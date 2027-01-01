import { z } from 'zod';

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

export function parse(schema, data) {
  const result = schema.safeParse(data ?? {});
  if (result.success) return result.data;
  const issue = result.error.issues[0];
  throw new HttpError(400, `${issue.path.join('.') || 'body'}: ${issue.message}`);
}

export const text = (max) => z.string().trim().min(1).max(max);
export const email = z.string().trim().toLowerCase().max(254).pipe(z.email());
export const id = z.coerce.number().int().positive().max(2147483647);
