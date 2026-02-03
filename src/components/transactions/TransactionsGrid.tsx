'use client';

import * as React from 'react';
import {
    Grid as DxGrid,
    Table,
    TableHeaderRow,
    TableEditRow,
    TableEditColumn,
    TableGroupRow,
    Toolbar,
    GroupingPanel,
    DragDropProvider
} from '@devexpress/dx-react-grid-material-ui';
import {
    ChangeSet,
    EditingState,
    Grouping,
    GroupingState,
    IntegratedGrouping,
    IntegratedSorting,
    Sorting,
    SortingState
} from '@devexpress/dx-react-grid';

import type { Account, Row, GridChangeSet } from '@/src/features/transactions/types';
import { DateProvider } from './providers/DateProvider';
import { TypeProvider } from './providers/TypeProvider';
import { CategoryProvider } from './providers/CategoryProvider';
import { AccountProviderFactory } from './providers/AccountProvider';

type Props = {
    rows: Row[];
    accounts: Account[];
    onCommit: (cs: GridChangeSet<Row>) => void;

    initialSorting?: Sorting[];
    initialGrouping?: Grouping[];
};

export function TransactionsGrid({ rows, accounts, onCommit, initialSorting = [], initialGrouping = [] }: Props) {
    const columns = React.useMemo(
        () => [
            { name: 'date', title: 'Date' },
            { name: 'type', title: 'Type' },
            { name: 'amount', title: 'Amount' },
            { name: 'accountId', title: 'Account' },
            { name: 'categoryName', title: 'Category' },
            { name: 'note', title: 'Note' }
        ],
        []
    );

    const AccountProvider = React.useMemo(() => AccountProviderFactory(accounts), [accounts]);

    const getRowId = React.useCallback((row: Row) => row.id, []);

    const [sorting, setSorting] = React.useState<Sorting[]>(initialSorting);
    const [grouping, setGrouping] = React.useState<Grouping[]>(initialGrouping);

    const commitChanges = React.useCallback(
        (changes: ChangeSet) => {
            onCommit(changes as unknown as GridChangeSet<Row>);
        },
        [onCommit]
    );

    return (
        <DxGrid rows={rows} columns={columns} getRowId={getRowId}>
            <EditingState onCommitChanges={commitChanges} />
            <DragDropProvider />
            <SortingState sorting={sorting} onSortingChange={setSorting} />
            <GroupingState grouping={grouping} onGroupingChange={setGrouping} />
            <IntegratedSorting />
            <IntegratedGrouping />

            <DateProvider for={['date']} />
            <TypeProvider for={['type']} />
            <AccountProvider for={['accountId']} />
            <CategoryProvider for={['categoryName']} />

            <Table />
            <TableHeaderRow showSortingControls />

            <TableGroupRow />
            <TableEditRow />
            <TableEditColumn showAddCommand showEditCommand showDeleteCommand />
            <Toolbar />
            <GroupingPanel />
        </DxGrid>
    );
}
