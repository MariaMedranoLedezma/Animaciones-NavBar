'use client';

import Image from 'next/image';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { Spinner } from '@/components/ui/spinner';
import { ShineBorder } from '@/components/ui/shine-border';
import { useTranslations } from 'next-intl';
import { useResendVerification } from '../hooks/useResendVerification';

interface VerifyEmailPageClientProps {
    email: string;
}

export const VerifyEmailPageClient = ({
    email,
}: VerifyEmailPageClientProps) => {
    const t = useTranslations('VerifyEmail.labels');
    const { isLoading, resendVerificationEmail } = useResendVerification({
        email,
    });

    return (
        <motion.div
            key={'verify-email-page'}
            initial={{ opacity: 0, y: -400 }}
            transition={{ type: 'tween', ease: 'easeOut', duration: 0.75 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-lg min-h-[392px] w-full bg-neutral-400/20 backdrop-blur-sm rounded-lg md:p-10 p-5 flex flex-col justify-center items-center gap-y-3 border-neutral-400/20"
        >
            <ShineBorder
                shineColor={['#01C38D', '#C8D0F5', '#3E4C8A']}
                borderWidth={1}
                duration={20}
            />
            <div className="relative inline-flex justify-center items-center">
                <div className="absolute bg-gray-500/20 rounded-sm w-20 h-16" />
                <Image
                    src="/send-email.gif"
                    alt="Email send animation"
                    width={120}
                    height={120}
                    priority
                    className="object-contain relative pt-2"
                />
            </div>
            <h1 className="text-3xl font-extrabold">{t('title')}</h1>
            <p className="text-neutral-300">{t('message')}</p>
            <div className="flex flex-col items-center gap-y-3 pt-3 w-full">
                <p className="text-xs italic text-neutral-300">
                    {t('resend.label')}
                </p>
                <Button
                    onClick={resendVerificationEmail}
                    disabled={isLoading}
                    className={`flex justify-center items-center w-full gap-2 bg-gradient-to-r from-emerald-400/30 via-emerald-400 to-emerald-400/30 text-base text-white font-medium py-5 rounded-md ${isLoading ? 'cursor-not-allowed opacity-70' : 'cursor-pointer hover:shadow-xl hover:-translate-y-1 active:translate-y-1 transition-all duration-300 ease-in-out'} `}
                >
                    {isLoading ? (
                        <>
                            <Spinner className="size-4" /> {t('resend.loading')}
                        </>
                    ) : (
                        t('resend.button')
                    )}
                </Button>
            </div>
        </motion.div>
    );
};
