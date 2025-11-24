import z from 'zod';

export const getSchemaResetPasswordForm = (t: (key: string) => string) =>
    z
        .object({
            password: z
                .string({ message: t('password.password_required') })
                .regex(/[a-z]/, t('password.password_minus'))
                .regex(/[A-Z]/, t('password.password_mayus'))
                .regex(/[0-9]/, t('password.password_number'))
                .regex(
                    /[!@#$%^&*(),.?":{}|<>_\-\\[\]]/,
                    t('password.password_special')
                )
                .min(8, t('password.password_length')),
            confirm_password: z
                .string({ message: t('password.password_required') })
                .regex(/[a-z]/, t('password.password_minus'))
                .regex(/[A-Z]/, t('password.password_mayus'))
                .regex(/[0-9]/, t('password.password_number'))
                .regex(
                    /[!@#$%^&*(),.?":{}|<>_\-\\[\]]/,
                    t('password.password_special')
                )
                .min(8, t('password.password_length')),
        })
        .refine((data) => data.password === data.confirm_password, {
            message: t('password.password_mismatch'),
            path: ['confirm_password'],
        });

export type resetPasswordFormType = z.infer<
    ReturnType<typeof getSchemaResetPasswordForm>
>;
