'use client';

import { CategoryScale, Chart, Legend, LinearScale, LineElement, PointElement, Tooltip } from 'chart.js';
import * as React from 'react';
import { Line } from 'react-chartjs-2';

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export function SpendingChart() {
    const data = React.useMemo(
        () => ({
            labels: ['Jan 1', 'Jan 2', 'Jan 3', 'Jan 4'],
            datasets: [
                {
                    label: 'Expenses',
                    data: [120, 40, 90, 20]
                }
            ]
        }),
        []
    );

    return (
        <div className='rounded-xl border p-4'>
            <h2 className='font-semibold mb-3'>Chart.js demo</h2>
            <Line data={data} />
        </div>
    );
}
