import { useRouter } from '@/i18n/navigation';
import { useAnimate } from 'motion/react';

const ANIMATION_CONFIG = {
    duration: 0.75,
    ease: 'easeInOut',
} as const;

export const useResetPasswordNavigation = () => {
    const router = useRouter();
    const [formScope, animateForm] = useAnimate();

    const handleNavigation = async (path: string) => {
        await Promise.all([
            animateForm(
                formScope.current,
                { opacity: 0, y: -250 },
                ANIMATION_CONFIG
            ),
        ]);

        setTimeout(() => router.push(path), 2000);
    };
    return { formScope, handleNavigation };
};
