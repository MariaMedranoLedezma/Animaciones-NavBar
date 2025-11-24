import { redirect } from '@/i18n/navigation';
import { LoginPageClient } from './components';
import { getServerSession } from '@/lib/get-session';

interface LoginPageProps {
    params: Promise<{ locale: string }>;
}

const LoginPage = async ({ params }: LoginPageProps) => {
    const { locale } = await params;
    const session = await getServerSession();

    if (session?.user.emailVerified) {
        redirect({ href: '/dashboard', locale });
    }

    if (session && !session.user.emailVerified) {
        redirect({ href: '/verify-email', locale });
    }

    return <LoginPageClient />;
};
export default LoginPage;
