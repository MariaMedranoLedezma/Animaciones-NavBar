'use client';

import { User } from '@/lib/auth';
import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';
import { signOut } from '@/lib/auth-actions';
import { useRouter } from '@/i18n/navigation';
import { AlertCircleIcon, PopcornIcon, UserIcon } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Image from 'next/image';

interface DashboardPageClientProps {
    userData: User;
}

export const DashboardPageClient = ({ userData }: DashboardPageClientProps) => {
    const router = useRouter();

    // ---------------------------------------------
    const handleSignOut = async () => {
        try {
            const result = await signOut();
            console.log('result: ', result);
            router.push('/sign-in');
        } catch (error) {
            console.error('Error al salir: ', error);
        }
    };

    // ---------------------------------------------

    return (
        <div className="min-h-screen w-full h-full flex flex-1 flex-col justify-center items-center bg-cyan-300/20 gap-5">
            Esto será un Dashboard!
            <pre className="mt-2 w-[340px] rounded-md bg-slate-950 p-4">
                <code className="text-white">
                    {JSON.stringify(userData, null, 2)}
                </code>
            </pre>
            <Button variant={'destructive'} onClick={handleSignOut}>
                LogOut
            </Button>
            <Button variant="outline">
                {userData.image ? (
                    <Image
                        src={userData.image}
                        alt={userData.name}
                        width={16}
                        height={16}
                        className="rounded-full object-cover"
                    />
                ) : (
                    <UserIcon />
                )}
                <span className="max-w-[12rem] truncate">{userData.name}</span>
            </Button>
            {!userData.emailVerified && (
                <Alert>
                    <PopcornIcon />
                    <AlertTitle>
                        Necesitas verificar tu email. No description.
                    </AlertTitle>
                    <AlertDescription>
                        <Button asChild>
                            <Link href="/verify-email">Verify Email</Link>
                        </Button>
                    </AlertDescription>
                </Alert>
            )}
            <p>Esto solo lo puedes ver siendo admin: </p>
            {userData.role === 'ADMIN' && (
                <Alert variant="destructive">
                    <AlertCircleIcon />
                    <AlertTitle>Unable to process your payment.</AlertTitle>
                    <AlertDescription>
                        <p>
                            Please verify your billing information and try
                            again.
                        </p>
                        <ul className="list-inside list-disc text-sm">
                            <li>Check your card details</li>
                            <li>Ensure sufficient funds</li>
                            <li>Verify billing address</li>
                        </ul>
                    </AlertDescription>
                </Alert>
            )}
            <div className="flex w-full justify-center items-center gap-4">
                <Link href="/">Home page</Link>
                <Link href="/admin">Admin Page</Link>
            </div>
        </div>
    );
};
