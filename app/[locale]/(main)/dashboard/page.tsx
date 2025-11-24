import { unauthorized } from 'next/navigation';
import { getServerSession } from '@/lib/get-session';
import { DashboardPageClient } from './components';

const DashboardPage = async () => {
    const session = await getServerSession();
    const user = session?.user;

    if (!user) unauthorized();

    return <DashboardPageClient userData={user} />;
};

export default DashboardPage;
