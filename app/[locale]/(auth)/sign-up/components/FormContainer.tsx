import Image from 'next/image';
import { motion } from 'motion/react';
import { ShineBorder } from '@/components/ui/shine-border';
import { RegisterForm } from './RegisterForm';
import { useTranslations } from 'next-intl';

interface FormBlockProps {
    scope: React.RefObject<HTMLDivElement>;
    onNavigate: (path: string) => void;
}

export const FormContainer = ({ scope, onNavigate }: FormBlockProps) => {
    const t = useTranslations('Register.Form_block.labels');

    return (
        <section className="flex flex-1 flex-col items-center justify-center p-5">
            <motion.div
                ref={scope}
                initial={{ opacity: 0, y: -400 }}
                transition={{ type: 'tween', ease: 'easeOut', duration: 0.75 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-xl min-h-[835px] w-full bg-neutral-400/20 backdrop-blur-sm rounded-lg md:p-10 p-5 flex flex-col justify-center items-center gap-y-5 border border-neutral-400/20"
            >
                <ShineBorder
                    shineColor={['#01C38D', '#C8D0F5', '#3E4C8A']}
                    borderWidth={1}
                    duration={20}
                />
                <div className="flex flex-col items-center gap-0.5">
                    <Image
                        src="/golearn-logo.png"
                        alt="GOIT Logo"
                        width={50}
                        height={50}
                        priority
                        className="object-contain"
                    />
                    <Image
                        src="/golearn-letra.png"
                        alt="GOIT Logo"
                        width={125}
                        height={50}
                        priority
                        className="object-contain"
                    />
                </div>

                <div className="flex items-center justify-center">
                    <p className="text-sm text-white font-extrabold">
                        {t('question_label')}
                    </p>
                    <p
                        className="text-gray-400 ps-2 underline cursor-pointer"
                        onClick={() => onNavigate('/sign-in')}
                    >
                        {t('login_label')}
                    </p>
                </div>

                <RegisterForm onNavigate={onNavigate} />
            </motion.div>
        </section>
    );
};
