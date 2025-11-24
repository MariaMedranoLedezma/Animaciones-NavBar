import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';

const ForbiddenPage = () => {
    return (
        <div className="min-h-screen flex flex-col gap-4 justify-center items-center">
            <h1>403 - Forbidden</h1>
            <p>You dont have access to this page</p>
            <Button asChild>
                <Link href="/dashboard">Go to dashboard</Link>
            </Button>
        </div>
    );
};

export default ForbiddenPage;
