import { Chart, ChartType } from 'chart.js';

type ChartWrapper<TType extends ChartType> = {
    chart?: Chart<TType>;
};

export function hasChart<TType extends ChartType>(value: unknown): value is ChartWrapper<TType> {
    return typeof value === 'object' && value !== null && 'chart' in value;
}
