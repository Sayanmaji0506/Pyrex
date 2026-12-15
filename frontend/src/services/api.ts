import type {
  AuthResponse,
  CodeRunResponse,
  CurriculumResponse,
  LessonSubmitResponse,
  ModuleItem,
  User,
} from '../types/pyrex';

const API_BASE = import.meta.env.VITE_API_URL ?? '';
const TOKEN_STORAGE_KEY = 'pyrex_access_token';

export function getStoredToken(): string | null {
  try {
    return localStorage.getItem(TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredToken(token: string | null): void {
  try {
    if (token) {
      localStorage.setItem(TOKEN_STORAGE_KEY, token);
    } else {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage restriction errors
  }
}

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers = new Headers(options.headers);
  if (!headers.has('Content-Type') && options.body) {
    headers.set('Content-Type', 'application/json');
  }
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let detail = `Request failed (${response.status})`;
    try {
      const errBody = await response.json();
      if (typeof errBody.detail === 'string') {
        detail = errBody.detail;
      } else if (Array.isArray(errBody.detail) && errBody.detail[0]?.msg) {
        detail = errBody.detail[0].msg;
      }
    } catch {
      // Keep generic message
    }
    throw new ApiError(detail, response.status);
  }

  return response.json() as Promise<T>;
}

export function registerUser(payload: {
  email: string;
  username: string;
  password: string;
}): Promise<AuthResponse> {
  return request<AuthResponse>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function loginUser(payload: {
  email: string;
  password: string;
}): Promise<AuthResponse> {
  return request<AuthResponse>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function fetchMe(): Promise<User> {
  return request<User>('/api/auth/me');
}

export function fetchCurriculum(): Promise<CurriculumResponse> {
  return request<CurriculumResponse>('/api/curriculum');
}

export function fetchModuleDetail(moduleId: number): Promise<ModuleItem> {
  return request<ModuleItem>(`/api/curriculum/modules/${moduleId}`);
}

export function runPythonCode(code: string): Promise<CodeRunResponse> {
  return request<CodeRunResponse>('/api/lessons/run', {
    method: 'POST',
    body: JSON.stringify({ code }),
  });
}

export function submitLesson(payload: {
  module_id: number;
  lesson_id: number;
  code?: string;
  selected_choice_index?: number;
}): Promise<LessonSubmitResponse> {
  return request<LessonSubmitResponse>('/api/lessons/submit', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
