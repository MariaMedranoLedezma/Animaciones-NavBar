import z from 'zod';

export const getSchemaLoginForm = (t: (key: string) => string) =>
    z.object({
        email: z
            .email(t('email.email_invalid'))
            .min(2, t('email.email_required'))
            .max(255, t('email.email_length'))
            .trim(),
        password: z
            .string({ message: t('password.password_required') })
            .min(8, t('password.password_length')),
        rememberMe: z.boolean().optional(),
    });

export type loginFormType = z.infer<ReturnType<typeof getSchemaLoginForm>>;
