import { redirect } from '@/i18n/navigation';
import { getServerSession } from '@/lib/get-session';
import EmailVerifiedPageClient from './components/EmailVerifiedPageClient';

interface EmailVerifiedPageProps {
    params: Promise<{ locale: string }>;
}

const EmailVerifiedPage = async ({ params }: EmailVerifiedPageProps) => {
    const { locale } = await params;
    const session = await getServerSession();

    if (!session) {
        redirect({ href: '/sign-in', locale });
    }

    if (!session?.user.emailVerified) {
        redirect({ href: '/verify-email', locale });
    }

    return (
        <section className="h-full flex flex-1 flex-col items-center justify-center p-5">
            <EmailVerifiedPageClient />
        </section>
    );
};

export default EmailVerifiedPage;
