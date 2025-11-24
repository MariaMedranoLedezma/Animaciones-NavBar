import { redirect } from '@/i18n/navigation';
import { getServerSession } from '@/lib/get-session';
import ResetPasswordPageClient from './components/ResetPasswordPageClient';

interface ResetPasswordPageProps {
    params: Promise<{ locale: string }>;
    searchParams: Promise<{ token: string }>;
}

const ResetPasswordPage = async ({
    params,
    searchParams,
}: ResetPasswordPageProps) => {
    const { locale } = await params;
    const { token } = await searchParams;
    const session = await getServerSession();

    if (!token) {
        redirect({ href: '/forgot-password', locale });
    }

    if (session?.user.emailVerified) {
        redirect({ href: '/dashboard', locale });
    }

    return (
        <section className="h-full flex flex-1 flex-col items-center justify-center p-5">
            <ResetPasswordPageClient token={token} />
        </section>
    );
};
export default ResetPasswordPage;
