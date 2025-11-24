import z from 'zod';

export const getSchemaForgotPasswordForm = (t: (key: string) => string) =>
    z.object({
        email: z
            .email(t('email.email_invalid'))
            .min(2, t('email.email_required'))
            .max(255, t('email.email_length'))
            .trim(),
    });

export type forgotPasswordFormType = z.infer<
    ReturnType<typeof getSchemaForgotPasswordForm>
>;
