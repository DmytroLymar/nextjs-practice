'use client';

import * as React from 'react';
import { Pie } from 'react-chartjs-2';
import type { ChartData, ChartOptions, Chart as ChartJSInstance } from 'chart.js';
import { registerChartJS } from '@/src/lib/chartjs';
import { hasChart } from './chartRef';

type PieChartData = ChartData<'pie', number[], string>;

type Props = {
    data: PieChartData;
    canRender: boolean;
    title: string;
    emptyText: string;
};

const options: ChartOptions<'pie'> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: false,
    plugins: {
        legend: {
            display: true,
            position: 'bottom',
            labels: { boxWidth: 10, boxHeight: 10, font: { size: 10 } }
        }
    }
};

export function CategoryPieChart({ data, canRender, title, emptyText }: Props) {
    React.useEffect(() => {
        registerChartJS();
    }, []);

    const wrapperRef = React.useRef<HTMLDivElement | null>(null);
    const chartRef = React.useRef<ChartJSInstance<'pie'> | null>(null);

    React.useEffect(() => {
        if (!wrapperRef.current) return;

        const ro = new ResizeObserver(() => {
            requestAnimationFrame(() => chartRef.current?.resize());
        });

        ro.observe(wrapperRef.current);
        return () => ro.disconnect();
    }, []);

    const hasData = (data.labels?.length ?? 0) > 0;

    return (
        <section className='rounded-xl border p-4 overflow-hidden'>
            <h2 className='font-semibold mb-3'>{title}</h2>

            {canRender ? (
                hasData ? (
                    <div ref={wrapperRef} className='relative w-full overflow-hidden h-90 sm:h-95 lg:h-100'>
                        <Pie
                            data={data}
                            options={options}
                            ref={(instance) => {
                                chartRef.current =
                                    instance && hasChart<'pie'>(instance) ? (instance.chart ?? null) : null;
                            }}
                        />
                    </div>
                ) : (
                    <div className='text-sm text-zinc-500'>{emptyText}</div>
                )
            ) : (
                <div className='text-sm text-zinc-500'>Loading…</div>
            )}
        </section>
    );
}
