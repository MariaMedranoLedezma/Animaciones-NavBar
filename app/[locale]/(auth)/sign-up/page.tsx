import { redirect } from '@/i18n/navigation';
import { getServerSession } from '@/lib/get-session';
import { RegisterPageClient } from './components';

interface RegisterPageProps {
    params: Promise<{ locale: string }>;
}

const RegisterPage = async ({ params }: RegisterPageProps) => {
    const { locale } = await params;
    const session = await getServerSession();

    if (session?.user.emailVerified) redirect({ href: '/dashboard', locale });

    return <RegisterPageClient />;
};
export default RegisterPage;
