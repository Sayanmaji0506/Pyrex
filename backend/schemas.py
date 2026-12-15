from pydantic import BaseModel, ConfigDict, EmailStr, Field


class UserRegister(BaseModel):
    email: EmailStr
    username: str = Field(min_length=2, max_length=32, pattern=r"^[a-zA-Z0-9_.-]+$")
    password: str = Field(min_length=6, max_length=128)


class UserLogin(BaseModel):
    email: EmailStr
    password: str = Field(min_length=1, max_length=128)


class UserOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    email: str
    username: str
    xp: int
    streak: int
    avatar_color: str
    unlocked_modules: list[int] = []
    completed_lesson_ids: list[int] = []


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserOut


class LessonOut(BaseModel):
    id: int
    module_id: int
    order_index: int
    title: str
    lesson_type: str
    concept_intro: str
    mascot_tip: str
    prompt: str
    starter_code: str
    choices: list[str] = []
    xp_reward: int
    is_completed: bool = False


class ModuleOut(BaseModel):
    id: int
    order_index: int
    title: str
    slug: str
    subtitle: str
    description: str
    difficulty: str
    xp_reward: int
    badge_title: str
    theme_color: str
    is_locked: bool
    lessons: list[LessonOut] = []


class CurriculumOut(BaseModel):
    modules: list[ModuleOut]
    total_xp_available: int


class LessonSubmitRequest(BaseModel):
    module_id: int
    lesson_id: int
    code: str | None = None
    selected_choice_index: int | None = None


class LessonSubmitResponse(BaseModel):
    correct: bool
    xp_earned: int
    total_xp: int | None = None
    mascot_feedback: str
    stdout: str = ""
    error: str | None = None


class CodeRunRequest(BaseModel):
    code: str = Field(max_length=4000)


class CodeRunResponse(BaseModel):
    success: bool
    stdout: str
    error: str | None = None
