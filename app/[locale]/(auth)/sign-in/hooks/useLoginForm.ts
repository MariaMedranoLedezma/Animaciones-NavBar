import { toast } from '@/lib/custom-toast';
import { signIn } from '@/lib/auth-actions';
import { useForm } from 'react-hook-form';
import { authClient } from '@/lib/auth-client';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginFormType } from '../schemas/loginForm.schema';
import { useTranslations } from 'next-intl';
import { useState, useMemo } from 'react';
import { emptyLoginFormData } from '../models/loginForm.model';
import { getSchemaLoginForm } from '../schemas/loginForm.schema';

interface UseLoginFormProps {
    onNavigate: (path: string) => void;
}

export const useLoginForm = ({ onNavigate }: UseLoginFormProps) => {
    const t = useTranslations('Login.Validation');
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const loginSchema = useMemo(() => getSchemaLoginForm(t), [t]);

    const form = useForm<loginFormType>({
        resolver: zodResolver(loginSchema),
        mode: 'onBlur',
        defaultValues: emptyLoginFormData,
    });

    const onSubmit = form.handleSubmit(async (values) => {
        try {
            setIsLoading(true);
            const result = await signIn(values);

            if (!result.user) {
                toast.error(
                    t('toast.error_message'),
                    t('toast.error_description')
                );
                return;
            }

            toast.success(
                t('toast.success_message'),
                t('toast.success_description')
            );

            onNavigate('/dashboard');
        } catch (error: unknown) {
            toast.error((error as Error).message);
        } finally {
            setIsLoading(false);
        }
    });

    const handleSocialSignIn = async (
        provider: 'google' | 'github' | 'microsoft'
    ) => {
        try {
            setIsLoading(true);
            const { error } = await authClient.signIn.social({
                provider,
                callbackURL: '/dashboard',
            });

            if (error) {
                throw new Error(error.message);
            }
        } catch (error: unknown) {
            toast.error((error as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    return { isLoading, onSubmit, form, handleSocialSignIn };
};
