import { toast } from '@/lib/custom-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import {
    forgotPasswordFormType,
    getSchemaForgotPasswordForm,
} from '../schemas/forgotPasswordForm.schema';
import { authClient } from '@/lib/auth-client';

export const useForgotPasswordForm = () => {
    const t = useTranslations('ForgotPassword.Validation');
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const forgotPassworSchema = useMemo(
        () => getSchemaForgotPasswordForm(t),
        [t]
    );

    const form = useForm<forgotPasswordFormType>({
        resolver: zodResolver(forgotPassworSchema),
        mode: 'onBlur',
        defaultValues: { email: '' },
    });

    const onSubmit = form.handleSubmit(async (values) => {
        try {
            setIsLoading(true);
            await authClient.requestPasswordReset({
                email: values.email,
                redirectTo: '/reset-password',
            });
            toast.success(
                t('toast.success_message'),
                t('toast.success_description')
            );
            form.reset();
        } catch (error: unknown) {
            toast.error((error as Error).message);
        } finally {
            setIsLoading(false);
        }
    });

    return { isLoading, onSubmit, form };
};
