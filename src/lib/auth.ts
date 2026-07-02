'use client';

const COOKIE = 'topdom_auth';

export function login(email: string, password: string): boolean {
  if (email === 'director@topdom.ru' && password === 'topdom2024') {
    document.cookie = `${COOKIE}=1; path=/; max-age=${60 * 60 * 24 * 30}`;
    return true;
  }
  return false;
}

export function logout() {
  document.cookie = `${COOKIE}=; path=/; max-age=0`;
}

export function isAuthed(): boolean {
  if (typeof document === 'undefined') return false;
  return document.cookie.split('; ').some((c) => c.startsWith(`${COOKIE}=1`));
}
