import type { AuthInitErrorCode } from '@/entities/session';

export class AuthInitError extends Error {
  code: AuthInitErrorCode;
  constructor(code: AuthInitErrorCode) {
    super();
    this.code = code;
  }
}
