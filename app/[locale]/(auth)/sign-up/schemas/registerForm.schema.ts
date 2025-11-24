import { z } from 'zod';

export const getSchemaRegisterForm = (t: (key: string) => string) =>
    z
        .object({
            firstname: z
                .string({ message: t('name.name_required') })
                .min(2, t('name.name_min_length'))
                .max(30, t('name.name_max_length'))
                .regex(/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/, t('name.name_invalid'))
                .trim(),
            lastname: z
                .string({ message: t('surname.surname_required') })
                .min(2, t('surname.surname_min_length'))
                .max(30, t('surname.surname_max_length'))
                .regex(
                    /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/,
                    t('surname.surname_invalid')
                )
                .trim(),
            email: z
                .email(t('email.email_invalid'))
                .min(2, t('email.email_min_length'))
                .max(255, t('email.email_length'))
                .trim(),
            phone: z
                .string({ message: t('phone.phone_required') })
                .min(10, t('phone.phone_min_length'))
                .max(21, t('phone.phone_max_length'))
                .regex(/^[0-9+\s]+$/, t('phone.phone_invalid'))
                .trim(),
            dof: z
                .date({
                    message: t('dof.date_invalid'),
                })
                .max(new Date(), t('dof.date_future'))
                .refine((date) => {
                    const today = new Date();
                    const age = new Date(
                        today.getFullYear() - 12,
                        today.getMonth(),
                        today.getDate()
                    );
                    return date <= age;
                }, t('dof.age_limit')),
            nationality: z.tuple([
                z
                    .string({
                        message: t('nationality.nationality_required'),
                    })
                    .min(1, t('nationality.nationality_invalid')),
                z.string().optional(),
            ]),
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
            terms: z
                .boolean({ message: t('terms.terms_invalid') })
                .refine((value) => value === true, {
                    message: t('terms.terms_required'),
                }),
        })
        .refine((data) => data.password === data.confirm_password, {
            message: t('password.password_mismatch'),
            path: ['confirm_password'],
        });

export type registerFormType = z.infer<
    ReturnType<typeof getSchemaRegisterForm>
>;
