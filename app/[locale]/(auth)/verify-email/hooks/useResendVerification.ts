import { toast } from '@/lib/custom-toast';
import { useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { useTranslations } from 'next-intl';

interface UseResendVerificationProps {
    email: string;
}

export const useResendVerification = ({
    email,
}: UseResendVerificationProps) => {
    const t = useTranslations('VerifyEmail.toast');
    const [isLoading, setIsLoading] = useState(false);

    const resendVerificationEmail = async () => {
        try {
            setIsLoading(true);
            const result = await authClient.sendVerificationEmail({
                email: email as string,
                callbackURL: '/email-verified',
            });

            if (result.error) {
                throw new Error(result.error.message);
            }
            toast.success(t('success_message'), t('success_description'));
        } catch (error: unknown) {
            toast.error((error as Error).message);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        isLoading,
        resendVerificationEmail,
    };
};
