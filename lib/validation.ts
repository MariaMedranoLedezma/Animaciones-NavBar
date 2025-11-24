import { z } from 'zod';

export const passwordSchema = z
    .string({ message: 'Password is required.' })
    .regex(/[a-z]/, 'Must contain at least one lowercase letter.')
    .regex(/[A-Z]/, 'Must contain at least one uppercase letter.')
    .regex(/[0-9]/, 'Must contain at least one number.')
    .regex(
        /[!@#$%^&*(),.?":{}|<>_\-\\[\]]/,
        'Must contain at least one special character.'
    )
    .min(8, 'Must be at least 8 characters.');
