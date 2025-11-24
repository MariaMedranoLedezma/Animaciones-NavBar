import { toast } from '@/lib/custom-toast';
import { signUp } from '@/lib/auth-actions';
import { useForm } from 'react-hook-form';
import { authClient } from '@/lib/auth-client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import { differenceInYears } from 'date-fns';
import { emptyRegisterFormData } from '../models/registerForm.model';
import {
    getSchemaRegisterForm,
    registerFormType,
} from '../schemas/registerForm.schema';

interface UseRegisterFormProps {
    onNavigate: (path: string) => void;
}

export const useRegisterForm = ({ onNavigate }: UseRegisterFormProps) => {
    const t = useTranslations('Register.Validation');
    const [isLoading, setIsLoading] = useState<boolean>(false);

    const registerSchema = useMemo(() => getSchemaRegisterForm(t), [t]);

    const form = useForm<registerFormType>({
        resolver: zodResolver(registerSchema),
        mode: 'onBlur',
        defaultValues: emptyRegisterFormData,
    });

    const onSubmit = form.handleSubmit(
        async (values) => {
            try {
                setIsLoading(true);
                const age = differenceInYears(new Date(), values.dof);
                const isMinor = age < 18;
                const result = await signUp(values, isMinor);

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

                onNavigate(
                    `/verify-email?email=${encodeURIComponent(values.email)}`
                );
            } catch (error: unknown) {
                toast.error((error as Error).message);
            } finally {
                setIsLoading(false);
            }
        },
        (errors) => {
            if (errors.terms) {
                toast.warning(t('terms.terms_required'));
            }
        }
    );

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

    return {
        isLoading,
        onSubmit,
        form,
        handleSocialSignIn,
    };
};
