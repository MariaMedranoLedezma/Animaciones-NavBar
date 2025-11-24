import { Button } from '@/components/ui/button';
import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import { TextEffect } from '@/components/motion-primitives/text-effect';
import { useTranslations } from 'next-intl';

interface InformationBlockProps {
    scope: React.RefObject<HTMLDivElement>;
    onNavigate: (path: string) => void;
}

const TEXT_ANIMATION_CONFIG = {
    per: 'char',
    preset: 'fade-in-blur',
} as const;

export const InformationBlock = ({
    scope,
    onNavigate,
}: InformationBlockProps) => {
    const t = useTranslations('Login.Information_block');

    return (
        <section className="hidden lg:flex lg:justify-center lg:items-center relative text-white">
            <Button
                onClick={() => onNavigate('/')}
                className="absolute text-neutral-300 top-4 right-4 bg-neutral-400/20 hover:bg-neutral-400/30 cursor-pointer hover:-translate-y-1 active:translate-y-1 transition-all duration-300 ease-in-out border border-neutral-400/20"
            >
                <ArrowLeft />
                {t('button_back_label')}
            </Button>
            <motion.div
                ref={scope}
                className="absolute flex flex-col gap-y-4 mx-5"
            >
                <TextEffect
                    {...TEXT_ANIMATION_CONFIG}
                    as="p"
                    delay={0.5}
                    speedReveal={0.4}
                    speedSegment={0.4}
                    className="text-3xl"
                >
                    {t('greeting_label')}
                </TextEffect>
                <TextEffect
                    {...TEXT_ANIMATION_CONFIG}
                    as="h1"
                    delay={0.5}
                    speedReveal={0.4}
                    speedSegment={0.4}
                    className="text-7xl font-extrabold mt-3"
                >
                    {t('title_label')}
                </TextEffect>
                <div className="mt-3 text-2xl font-medium">
                    <TextEffect {...TEXT_ANIMATION_CONFIG} as="p" delay={2.5}>
                        {t('messages.label_1')}
                    </TextEffect>
                    <TextEffect {...TEXT_ANIMATION_CONFIG} as="p" delay={3}>
                        {t('messages.label_2')}
                    </TextEffect>
                    <TextEffect {...TEXT_ANIMATION_CONFIG} as="p" delay={3.5}>
                        {t('messages.label_3')}
                    </TextEffect>
                </div>
                <TextEffect
                    {...TEXT_ANIMATION_CONFIG}
                    as="p"
                    delay={5}
                    className="text-xl mt-2 font-medium italic"
                >
                    {t('messages.label_4')}
                </TextEffect>
            </motion.div>
        </section>
    );
};
