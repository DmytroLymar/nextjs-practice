'use client';

import * as React from 'react';
import { Line } from 'react-chartjs-2';
import type { ChartData, ChartOptions } from 'chart.js';
import type { Chart as ChartJSInstance } from 'chart.js';
import { registerChartJS } from '@/src/lib/chartjs';
import { hasChart } from './chartRef';

type LineChartData = ChartData<'line', number[], string>;

type Props = {
    data: LineChartData;
    canRender: boolean;
    title: string;
};

const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    animation: false, // важливо для стабільності на мобілці
    plugins: {
        legend: { position: 'bottom', labels: { boxWidth: 10, boxHeight: 10, font: { size: 10 } } }
    },
    scales: {
        x: { ticks: { autoSkip: true, maxTicksLimit: 6, maxRotation: 0 } },
        y: { ticks: { precision: 0 } }
    }
};

export function BalanceLineChart({ data, canRender, title }: Props) {
    React.useEffect(() => {
        registerChartJS();
    }, []);

    const wrapperRef = React.useRef<HTMLDivElement | null>(null);
    const chartRef = React.useRef<ChartJSInstance<'line'> | null>(null);

    React.useEffect(() => {
        if (!wrapperRef.current) return;

        const ro = new ResizeObserver(() => {
            // даємо браузеру застосувати layout і лише потім ресайзимо графік
            requestAnimationFrame(() => chartRef.current?.resize());
        });

        ro.observe(wrapperRef.current);
        return () => ro.disconnect();
    }, []);

    return (
        <section className='rounded-xl border p-4 overflow-hidden'>
            <h2 className='font-semibold mb-3'>{title}</h2>

            {canRender ? (
                <div ref={wrapperRef} className='relative w-full overflow-hidden h-80 sm:h-85 lg:h-90'>
                    <Line
                        data={data}
                        options={options}
                        ref={(instance) => {
                            chartRef.current = instance && hasChart<'line'>(instance) ? (instance.chart ?? null) : null;
                        }}
                    />
                </div>
            ) : (
                <div className='text-sm text-zinc-500'>Loading…</div>
            )}
        </section>
    );
}
