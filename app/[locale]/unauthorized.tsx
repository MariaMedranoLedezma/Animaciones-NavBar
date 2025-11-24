import { Link } from '@/i18n/navigation';
import { Button } from '@/components/ui/button';

const UnauthorizedPage = () => {
    return (
        <div className="min-h-screen flex flex-col gap-3 justify-center items-center">
            <h1>401 - Unauthorized</h1>
            <p>Please sign in to continue</p>
            <Button asChild className="cursor-pointer">
                <Link href="/login">Sign in</Link>
            </Button>
        </div>
    );
};

export default UnauthorizedPage;
