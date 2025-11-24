import { Skeleton } from '@/components/ui/skeleton';

const loading = () => {
    return (
        <div className="min-h-screen w-full grid lg:grid-cols-2">
            <section className="hidden lg:flex lg:flex-col lg:items-end lg:justify-center lg:space-y-6 lg:p-5">
                <Skeleton className="h-12 w-48" />
                <Skeleton className="h-16 w-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-6 w-2/4" />
                <Skeleton className="h-6 w-2/4" />
                <Skeleton className="h-6 w-1/4" />
            </section>
            <section className="flex items-center justify-center p-5">
                <div className="min-w-xl min-h-[835px] flex flex-col justify-center items-center md:p-10 p-5 space-y-6 bg-neutral-400/10 rounded-lg">
                    <Skeleton className="w-16 h-16 rounded-full" />
                    <Skeleton className="h-5 w-[250px]" />
                    <div className="grid grid-cols-2 w-full gap-x-6">
                        <Skeleton className="h-14 w-full" />
                        <Skeleton className="h-14 w-full" />
                    </div>
                    <Skeleton className="h-14 w-full" />
                    <div className="grid grid-cols-2 w-full gap-x-6">
                        <Skeleton className="h-14 w-full" />
                        <Skeleton className="h-14 w-full" />
                    </div>
                    <div className="grid grid-cols-2 w-full gap-x-6">
                        <Skeleton className="h-14 w-full" />
                        <Skeleton className="h-14 w-full" />
                    </div>
                    <Skeleton className="h-14 w-full" />
                    <Skeleton className="h-5 w-[250px]" />
                    <Skeleton className="h-12 w-3/4" />
                    <Skeleton className="h-12 w-3/4" />
                </div>
            </section>
        </div>
    );
};
export default loading;
