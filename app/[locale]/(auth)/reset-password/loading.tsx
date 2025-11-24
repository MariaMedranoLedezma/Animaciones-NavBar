import { Skeleton } from '@/components/ui/skeleton';

const loading = () => {
    return (
        <section className="min-h-screen w-full flex justify-center items-center">
            <div className="min-w-lg min-h-[500px] flex flex-col justify-center items-center md:p-10 p-5 space-y-6 bg-neutral-400/10 rounded-lg">
                <Skeleton className="w-16 h-16 rounded-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-14 w-full" />
                <Skeleton className="h-12 w-3/4" />
            </div>
        </section>
    );
};
export default loading;
