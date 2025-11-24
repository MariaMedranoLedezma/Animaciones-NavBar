'use client';

import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import { DotLoader } from '@/components/gsap/dot-loader';

export type DotFlowProps = {
    items: {
        title: string;
        frames: number[][];
        duration?: number;
        repeatCount?: number;
    }[];
    isPlaying?: boolean;
    dotClassName?: string
    className?: string;
};

export const DotFlow = ({ items, isPlaying = true, dotClassName, className}: DotFlowProps) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const [index, setIndex] = useState(0);
    const { contextSafe } = useGSAP();

    useEffect(() => {
        setIndex(0);
    }, [items]);

    const next = contextSafe(() => {
        setIndex((prev) => (prev + 1) % items.length);
    });

    return (
        <div
            ref={containerRef}
            className=""
        >
            <DotLoader
                frames={items[index]?.frames ?? []}
                onComplete={next}
                isPlaying={isPlaying}
                repeatCount={items[index]?.repeatCount ?? 1}
                duration={items[index]?.duration ?? 150}
                className={className}
                dotClassName={ dotClassName}
            />
        </div>
    );
};
