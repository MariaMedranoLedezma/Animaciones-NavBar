import { getServerSession } from '@/lib/get-session';
import { forbidden, unauthorized } from 'next/navigation';

const AdminPage = async () => {
    const session = await getServerSession();
    const user = session?.user;

    if (!session) unauthorized();
    if (user?.role !== 'ADMIN') forbidden();

    return (
        <div className="min-h-screen flex flex-col justify-center items-center bg-amber-200/20">
            <h1>Si ves esto eres el ADMIN</h1>
        </div>
    );
};
export default AdminPage;
