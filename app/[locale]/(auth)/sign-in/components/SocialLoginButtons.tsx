import Image from 'next/image';
import { motion } from 'motion/react';

interface SocialLoginButtonsProps {
    isLoading: boolean;
    handleSocialSignIn: (provider: 'google' | 'github' | 'microsoft') => void;
}

export const SocialLoginButtons = ({
    isLoading,
    handleSocialSignIn,
}: SocialLoginButtonsProps) => {
    return (
        <div className="flex gap-4">
            <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ y: 2 }}
                disabled={isLoading}
                onClick={() => handleSocialSignIn('github')}
                className="w-full flex items-center justify-center bg-gradient-to-r from-white/40 via-white to-white/40 hover:shadow-xl rounded-sm py-1.5 my-1 cursor-pointer"
            >
                <Image
                    src="/github-logo.png"
                    alt="Github logo"
                    width={25}
                    height={25}
                    priority
                />
            </motion.button>
            <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ y: 2 }}
                disabled={isLoading}
                onClick={() => handleSocialSignIn('microsoft')}
                className="w-full flex items-center justify-center bg-gradient-to-r from-white/40 via-white to-white/40 hover:shadow-xl rounded-sm py-1.5 my-1 cursor-pointer"
            >
                <Image
                    src="/microsoft-logo.png"
                    alt="Microsoft logo"
                    width={25}
                    height={25}
                    priority
                />
            </motion.button>
            <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ y: 2 }}
                disabled={isLoading}
                onClick={() => handleSocialSignIn('google')}
                className="w-full flex items-center justify-center bg-gradient-to-r from-white/40 via-white to-white/40 hover:shadow-xl rounded-sm py-1.5 my-1 cursor-pointer"
            >
                <Image
                    src="/google-logo.png"
                    alt="Google logo"
                    width={25}
                    height={25}
                    priority
                />
            </motion.button>
        </div>
    );
};
