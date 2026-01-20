'use client';

import * as React from 'react';
import Paper from '@mui/material/Paper';

import { Grid, Table, TableHeaderRow } from '@devexpress/dx-react-grid-material-ui';

import { SortingState, IntegratedSorting, type Sorting } from '@devexpress/dx-react-grid';

type Row = {
    id: string;
    date: string;
    type: 'income' | 'expense';
    amount: number;
    note?: string;
};

const columns = [
    { name: 'date', title: 'Date' },
    { name: 'type', title: 'Type' },
    { name: 'amount', title: 'Amount' },
    { name: 'note', title: 'Note' }
];

export function RecordsGrid() {
    const [rows] = React.useState<Row[]>([
        { id: 'r1', date: '2026-01-01', type: 'expense', amount: 120, note: 'Groceries' },
        { id: 'r2', date: '2026-01-02', type: 'income', amount: 300, note: 'Salary part' }
    ]);

    const [sorting, setSorting] = React.useState<Sorting[]>([{ columnName: 'date', direction: 'asc' as const }]);

    return (
        <Paper className='p-3 rounded-xl'>
            <div className='px-2 py-1 font-semibold'>Records</div>

            <Grid rows={rows} columns={columns}>
                <SortingState sorting={sorting} onSortingChange={setSorting} />
                <IntegratedSorting />

                <Table />
                <TableHeaderRow showSortingControls />
            </Grid>
        </Paper>
    );
}
