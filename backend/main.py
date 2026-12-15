import json
import os
from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session, selectinload

from auth import (
    create_access_token,
    get_current_user,
    get_optional_user,
    hash_password,
    verify_password,
)
from database import Base, SessionLocal, engine, get_db
from models import Lesson, Module, User, UserProgress
from sandbox import execute_python_safely
from schemas import (
    CodeRunRequest,
    CodeRunResponse,
    CurriculumOut,
    LessonOut,
    LessonSubmitRequest,
    LessonSubmitResponse,
    ModuleOut,
    TokenResponse,
    UserLogin,
    UserOut,
    UserRegister,
)
from seed import seed_curriculum


@asynccontextmanager
async def lifespan(_app: FastAPI):
    """Initialize SQLite schema and seed Python curriculum on startup."""
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_curriculum(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title="Pyrex API",
    description="Gamified Python learning backend for Pyrex",
    version="1.0.0",
    lifespan=lifespan,
)

cors_origins = os.getenv(
    "PYREX_CORS_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173"
).split(",")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[origin.strip() for origin in cors_origins if origin.strip()],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def _completed_lesson_ids(db: Session, user: User | None) -> set[int]:
    if user is None:
        return set()
    rows = (
        db.query(UserProgress.lesson_id)
        .filter(UserProgress.user_id == user.id, UserProgress.completed.is_(True))
        .all()
    )
    return {row[0] for row in rows}


def _build_user_out(db: Session, user: User) -> UserOut:
    completed_ids = sorted(_completed_lesson_ids(db, user))
    module_ids = [row[0] for row in db.query(Module.id).order_by(Module.order_index).all()]
    return UserOut(
        id=user.id,
        email=user.email,
        username=user.username,
        xp=user.xp,
        streak=user.streak,
        avatar_color=user.avatar_color,
        unlocked_modules=module_ids,
        completed_lesson_ids=completed_ids,
    )


def _serialize_module(
    module: Module, user: User | None, completed_ids: set[int]
) -> ModuleOut:
    is_locked = module.order_index > 1 and user is None
    lessons_out = [
        LessonOut(
            id=lesson.id,
            module_id=lesson.module_id,
            order_index=lesson.order_index,
            title=lesson.title,
            lesson_type=lesson.lesson_type,
            concept_intro=lesson.concept_intro,
            mascot_tip=lesson.mascot_tip,
            prompt=lesson.prompt,
            starter_code=lesson.starter_code if not is_locked else "",
            choices=json.loads(lesson.choices or "[]") if not is_locked else [],
            xp_reward=lesson.xp_reward,
            is_completed=lesson.id in completed_ids,
        )
        for lesson in sorted(module.lessons, key=lambda l: l.order_index)
    ]
    return ModuleOut(
        id=module.id,
        order_index=module.order_index,
        title=module.title,
        slug=module.slug,
        subtitle=module.subtitle,
        description=module.description,
        difficulty=module.difficulty,
        xp_reward=module.xp_reward,
        badge_title=module.badge_title,
        theme_color=module.theme_color,
        is_locked=is_locked,
        lessons=lessons_out,
    )


@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "pyrex-api"}


@app.post("/api/auth/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def register(payload: UserRegister, db: Session = Depends(get_db)):
    normalized_email = payload.email.lower().strip()
    normalized_username = payload.username.strip()

    if db.query(User).filter(User.email == normalized_email).first():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="An account with this email already exists.",
        )
    if db.query(User).filter(User.username == normalized_username).first():
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail="This username is already taken.",
        )

    user = User(
        email=normalized_email,
        username=normalized_username,
        hashed_password=hash_password(payload.password),
        xp=50,  # Welcome bonus XP
        streak=1,
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(user.id, user.email)
    return TokenResponse(access_token=token, user=_build_user_out(db, user))


@app.post("/api/auth/login", response_model=TokenResponse)
def login(payload: UserLogin, db: Session = Depends(get_db)):
    normalized_email = payload.email.lower().strip()
    user = db.query(User).filter(User.email == normalized_email).first()
    if user is None or not verify_password(payload.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password.",
        )

    token = create_access_token(user.id, user.email)
    return TokenResponse(access_token=token, user=_build_user_out(db, user))


@app.get("/api/auth/me", response_model=UserOut)
def get_me(
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    return _build_user_out(db, current_user)


@app.get("/api/curriculum", response_model=CurriculumOut)
def get_curriculum(
    user: User | None = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    modules = (
        db.query(Module)
        .options(selectinload(Module.lessons))
        .order_by(Module.order_index)
        .all()
    )
    completed_ids = _completed_lesson_ids(db, user)
    serialized = [_serialize_module(m, user, completed_ids) for m in modules]
    total_xp = sum(m.xp_reward for m in modules)
    return CurriculumOut(modules=serialized, total_xp_available=total_xp)


@app.get("/api/curriculum/modules/{module_id}", response_model=ModuleOut)
def get_module_detail(
    module_id: int,
    user: User | None = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    if module_id > 1 and user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Create a free account or sign in to unlock modules beyond Module 1.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    module = (
        db.query(Module)
        .options(selectinload(Module.lessons))
        .filter(Module.id == module_id)
        .first()
    )
    if module is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Module not found.")

    if module.order_index > 1 and user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authentication required for this module.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    completed_ids = _completed_lesson_ids(db, user)
    return _serialize_module(module, user, completed_ids)


@app.post("/api/lessons/run", response_model=CodeRunResponse)
def run_code_snippet(payload: CodeRunRequest):
    result = execute_python_safely(payload.code)
    return CodeRunResponse(success=result.success, stdout=result.stdout, error=result.error)


@app.post("/api/lessons/submit", response_model=LessonSubmitResponse)
def submit_lesson(
    payload: LessonSubmitRequest,
    user: User | None = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    if payload.module_id > 1 and user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Please sign in to submit lessons beyond Module 1.",
            headers={"WWW-Authenticate": "Bearer"},
        )

    lesson = (
        db.query(Lesson)
        .filter(Lesson.id == payload.lesson_id, Lesson.module_id == payload.module_id)
        .first()
    )
    if lesson is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Lesson not found.")

    stdout = ""
    error = None
    correct = False
    mascot_feedback = ""

    if lesson.lesson_type == "quiz":
        if payload.selected_choice_index is None:
            return LessonSubmitResponse(
                correct=False,
                xp_earned=0,
                total_xp=user.xp if user else None,
                mascot_feedback="Pick one of the answer choices before checking!",
            )
        correct = payload.selected_choice_index == lesson.correct_choice_index
        mascot_feedback = (
            "Hoot-ray! Nailed it—your Python instincts are razor sharp!"
            if correct
            else f"Not quite! Hint: {lesson.mascot_tip}"
        )
    else:
        code = (payload.code or "").strip()
        if not code:
            return LessonSubmitResponse(
                correct=False,
                xp_earned=0,
                total_xp=user.xp if user else None,
                mascot_feedback="Your editor is empty! Write a Python spell and run it.",
            )
        result = execute_python_safely(code)
        stdout = result.stdout
        error = result.error

        if not result.success:
            return LessonSubmitResponse(
                correct=False,
                xp_earned=0,
                total_xp=user.xp if user else None,
                mascot_feedback="Whoops, Python hit a snag! Check the error console and try again.",
                stdout=stdout,
                error=error,
            )

        expected_keywords: list[str] = json.loads(lesson.expected_keywords or "[]")
        missing_kw = [kw for kw in expected_keywords if kw not in code]
        actual_out = stdout.strip()
        expected_out = lesson.expected_output.strip()

        if missing_kw:
            correct = False
            mascot_feedback = (
                f"Your code ran, but make sure you use `{missing_kw[0]}` in your solution!"
            )
        elif actual_out == expected_out:
            correct = True
            mascot_feedback = (
                "Pure Python magic! Output matched perfectly—keep that streak blazing!"
            )
        else:
            correct = False
            mascot_feedback = (
                f"Almost there! Expected `{expected_out}` but got `{actual_out or '(nothing)'}`."
            )

    xp_earned = 0
    if correct:
        if user is not None:
            existing = (
                db.query(UserProgress)
                .filter(UserProgress.user_id == user.id, UserProgress.lesson_id == lesson.id)
                .first()
            )
            if existing is None:
                db.add(
                    UserProgress(
                        user_id=user.id,
                        lesson_id=lesson.id,
                        completed=True,
                        xp_earned=lesson.xp_reward,
                    )
                )
                user.xp += lesson.xp_reward
                xp_earned = lesson.xp_reward
                db.commit()
                db.refresh(user)
            else:
                mascot_feedback = "Already mastered—and still sharp! Keep advancing along the path."
        else:
            xp_earned = lesson.xp_reward
            mascot_feedback += " Sign in to save this XP to your Pyrex profile!"

    return LessonSubmitResponse(
        correct=correct,
        xp_earned=xp_earned,
        total_xp=user.xp if user else None,
        mascot_feedback=mascot_feedback,
        stdout=stdout,
        error=error,
    )
