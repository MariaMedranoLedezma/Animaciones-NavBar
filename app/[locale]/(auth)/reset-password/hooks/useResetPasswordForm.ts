import { toast } from '@/lib/custom-toast';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import {
    getSchemaResetPasswordForm,
    resetPasswordFormType,
} from '../schemas/getSchemaResetPasswordForm';
import { authClient } from '@/lib/auth-client';

interface useResetPasswordFormProps {
    token: string;
    handleNavigation: (path: string) => void;
}

export const useResetPasswordForm = ({
    token,
    handleNavigation,
}: useResetPasswordFormProps) => {
    const t = useTranslations('ResetPassword.Validation');
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const resetPasswordSchema = useMemo(
        () => getSchemaResetPasswordForm(t),
        [t]
    );

    const form = useForm<resetPasswordFormType>({
        resolver: zodResolver(resetPasswordSchema),
        mode: 'onBlur',
        defaultValues: { password: '', confirm_password: '' },
    });

    const onSubmit = form.handleSubmit(async (values) => {
        try {
            setIsLoading(true);
            const { error } = await authClient.resetPassword({
                newPassword: values.password,
                token,
            });

            if (error) {
                throw new Error(error.message);
            }

            toast.success(
                t('toast.success_message'),
                t('toast.success_description')
            );
            form.reset();
            handleNavigation('/sign-in');
        } catch (error: unknown) {
            toast.error((error as Error).message);
        } finally {
            setIsLoading(false);
        }
    });

    return { isLoading, onSubmit, form };
};
