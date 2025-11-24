import { redirect } from '@/i18n/navigation';
import { getServerSession } from '@/lib/get-session';
import { VerifyEmailPageClient } from './components/VerifyEmailPageClient';

interface VerifyEmailPageProps {
    params: Promise<{ locale: string }>;
    searchParams: Promise<{ email: string }>;
}

const VerifyEmailPage = async ({
    params,
    searchParams,
}: VerifyEmailPageProps) => {
    const session = await getServerSession();
    const { email } = await searchParams;
    const { locale } = await params;

    if (session?.user?.emailVerified) {
        redirect({ href: '/dashboard', locale });
    }

    const userEmail = session?.user.email || email;

    if (!userEmail) {
        redirect({ href: '/sign-up', locale });
    }

    return (
        <section className="h-full flex flex-1 flex-col items-center justify-center p-5">
            <VerifyEmailPageClient email={userEmail} />
        </section>
    );
};

export default VerifyEmailPage;
