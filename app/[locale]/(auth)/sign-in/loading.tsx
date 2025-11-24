import { Skeleton } from '@/components/ui/skeleton';

const loading = () => {
    return (
        <div className="min-h-screen w-full grid lg:grid-cols-2">
            <section className="flex items-center justify-center p-5">
                <div className="min-w-lg min-h-[550px] flex flex-col justify-center items-center md:p-10 p-5 space-y-6 bg-neutral-400/10 rounded-lg">
                    <Skeleton className="w-16 h-16 rounded-full" />
                    <Skeleton className="h-5 w-[250px]" />
                    <Skeleton className="h-14 w-full" />
                    <Skeleton className="h-14 w-full" />
                    <Skeleton className="h-5 w-[250px]" />
                    <Skeleton className="h-12 w-3/4" />
                    <Skeleton className="h-12 w-3/4" />
                </div>
            </section>
            <section className="hidden lg:flex lg:flex-col lg:items-start lg:justify-center lg:space-y-6 lg:p-5">
                <Skeleton className="h-12 w-48" />
                <Skeleton className="h-16 w-3/4" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-6 w-2/4" />
                <Skeleton className="h-6 w-2/4" />
                <Skeleton className="h-6 w-1/4" />
            </section>
        </div>
    );
};
export default loading;
