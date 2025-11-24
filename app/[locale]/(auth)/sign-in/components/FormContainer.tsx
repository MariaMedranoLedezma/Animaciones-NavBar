import Image from 'next/image';
import { motion } from 'motion/react';
import { LoginForm } from './LoginForm';
import { ShineBorder } from '@/components/ui/shine-border';
import { useTranslations } from 'next-intl';

interface InformationBlockProps {
    scope: React.RefObject<HTMLDivElement>;
    onNavigate: (path: string) => void;
}

export const FormContainer = ({ scope, onNavigate }: InformationBlockProps) => {
    const t = useTranslations('Login.Form_block');

    return (
        <section className="flex flex-1 flex-col items-center justify-center p-5">
            <motion.div
                ref={scope}
                initial={{ opacity: 0, y: -400 }}
                transition={{ type: 'tween', ease: 'easeOut', duration: 0.75 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-xl min-h-[550px] w-full bg-neutral-400/20 backdrop-blur-sm rounded-lg md:p-10 p-5 flex flex-col justify-center items-center gap-y-5 border border-neutral-400/20"
            >
                <ShineBorder
                    shineColor={['#01C38D', '#C8D0F5', '#3E4C8A']}
                    borderWidth={1}
                    duration={20}
                />
                <div className="flex flex-col items-center gap-0 5">
                    <Image
                        src="/golearn-logo.png"
                        alt="GOLEARN Logo"
                        width={50}
                        height={50}
                        className="object-contain"
                        priority
                    />
                    <Image
                        src="/golearn-letra.png"
                        alt="GOLEARN Logo"
                        width={125}
                        height={50}
                        className="object-contain"
                        priority
                    />
                </div>

                <div className="flex items-center justify-center">
                    <p className="text-sm text-neutral-300 font-extrabold">
                        {t('labels.question_label')}
                    </p>
                    <button
                        type="button"
                        className="text-sm text-gray-400 ps-2 underline cursor-pointer"
                        onClick={() => onNavigate('/sign-up')}
                    >
                        {t('labels.register_label')}
                    </button>
                </div>

                <LoginForm onNavigate={onNavigate} />
            </motion.div>
        </section>
    );
};
