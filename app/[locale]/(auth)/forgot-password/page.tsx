import { redirect } from '@/i18n/navigation';
import { getServerSession } from '@/lib/get-session';
import ForgotPasswordPageClient from './components/ForgotPasswordPageClient';

interface ForgotPasswordPageProps {
    params: Promise<{ locale: string }>;
}

const ForgotPasswordPage = async ({ params }: ForgotPasswordPageProps) => {
    const { locale } = await params;
    const session = await getServerSession();

    if (session?.user.emailVerified) {
        redirect({ href: '/dashboard', locale });
    }

    return (
        <section className="h-full flex flex-1 flex-col items-center justify-center p-5">
            <ForgotPasswordPageClient />
        </section>
    );
};
export default ForgotPasswordPage;
