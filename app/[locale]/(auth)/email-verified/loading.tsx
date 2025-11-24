import { Skeleton } from '@/components/ui/skeleton';

const loading = () => {
    return (
        <section className="min-h-screen w-full flex justify-center items-center">
            <div className="flex flex-col justify-center items-center min-w-lg min-h-72 bg-neutral-400/10 rounded-lg space-y-4 md:p-10 p-5">
                <Skeleton className="w-16 h-16 rounded-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-12 w-full" />
            </div>
        </section>
    );
};
export default loading;
