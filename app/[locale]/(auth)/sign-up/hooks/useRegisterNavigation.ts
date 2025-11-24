import { useRouter } from '@/i18n/navigation';
import { useAnimate } from 'motion/react';

const ANIMATION_CONFIG = {
    duration: 0.75,
    ease: 'easeInOut',
} as const;

export const useRegisterNavigation = () => {
    const router = useRouter();
    const [infoScope, animateInfo] = useAnimate();
    const [formScope, animateForm] = useAnimate();

    const handleNavigation = async (path: string) => {
        await Promise.all([
            animateInfo(
                infoScope.current,
                { opacity: 0, y: 250 },
                ANIMATION_CONFIG
            ),
            animateForm(
                formScope.current,
                { opacity: 0, y: -250 },
                ANIMATION_CONFIG
            ),
        ]);

        router.push(path);
    };
    return { infoScope, formScope, handleNavigation };
};
