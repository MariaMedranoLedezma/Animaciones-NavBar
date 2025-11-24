'use client';

import Threads from '@/components/Threads';

interface Props {
    children: React.ReactNode;
}

const AuthLayout = ({ children }: Props) => {
    return (
        <div className="min-h-screen relative">
            <div className="fixed inset-0 w-full h-full bg-black">
                <Threads
                    color={[0.14, 0.76, 0.55]}
                    amplitude={2}
                    distance={0}
                    enableMouseInteraction={false}
                />
            </div>
            <div className="absolute z-10 w-full h-full">{children}</div>
        </div>
    );
};

export default AuthLayout;
