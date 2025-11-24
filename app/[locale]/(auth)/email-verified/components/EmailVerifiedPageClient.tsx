'use client';
import Image from 'next/image';
import { Link } from '@/i18n/navigation';
import { motion } from 'motion/react';
import { Button } from '@/components/ui/button';
import { ShineBorder } from '@/components/ui/shine-border';
import { useTranslations } from 'next-intl';

const EmailVerifiedPageClient = () => {
    const t = useTranslations('EmailVerified');
    return (
        <motion.div
            key={'email-verified-page'}
            initial={{ opacity: 0, y: -400 }}
            transition={{ type: 'tween', ease: 'easeOut', duration: 0.75 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-lg min-h-[302px] w-full bg-neutral-400/20 backdrop-blur-sm rounded-lg md:p-10 p-5 flex flex-col justify-center items-center gap-y-3 border border-neutral-400/20"
        >
            <ShineBorder
                shineColor={['#01C38D', '#C8D0F5', '#3E4C8A']}
                borderWidth={1}
                duration={20}
            />
            <div className="relative inline-flex justify-center items-center">
                <div className="absolute bg-gray-500/20 rounded-sm w-20 h-16" />
                <Image
                    src="/email-verified.gif"
                    alt="Email verified animation"
                    width={120}
                    height={120}
                    priority
                    className="object-contain relative pt-2"
                />
            </div>
            <h1 className="text-3xl font-extrabold">{t('title')}</h1>
            <p className="text-neutral-300">{t('message')}</p>
            <Button
                asChild
                className="w-full mt-2 bg-gradient-to-r from-emerald-400/30 via-emerald-400 to-emerald-400/30 text-base text-white font-medium py-5 cursor-pointer hover:-translate-y-1 active:translate-y-1 transition-all duration-300 ease-in-out hover:shadow-xl"
            >
                <Link href="/dashboard">{t('button_label')}</Link>
            </Button>
        </motion.div>
    );
};

export default EmailVerifiedPageClient;
