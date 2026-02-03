'use client';

import * as React from 'react';
import { DataTypeProvider } from '@devexpress/dx-react-grid';
import { MenuItem, Select } from '@mui/material';
import type { Account } from '@/src/features/transactions/types';

type EditorProps<T> = { value?: T; onValueChange: (next: T) => void };
type FormatterProps<T> = { value?: T };

export function AccountProviderFactory(accounts: Account[]) {
    const AccountEditor: React.FC<EditorProps<string>> = ({ value, onValueChange }) => (
        <Select
            size='small'
            value={value ?? accounts[0]?.id ?? ''}
            onChange={(e) => onValueChange(String(e.target.value))}
            displayEmpty
        >
            {accounts.map((a) => (
                <MenuItem key={a.id} value={a.id}>
                    {a.name} ({a.currency})
                </MenuItem>
            ))}
        </Select>
    );

    const AccountFormatter: React.FC<FormatterProps<string>> = ({ value }) => {
        const a = accounts.find((x) => x.id === value);
        return <span>{a ? `${a.name} (${a.currency})` : '—'}</span>;
    };

    const Provider: React.FC<{ for: string[] }> = (props) => (
        <DataTypeProvider formatterComponent={AccountFormatter} editorComponent={AccountEditor} {...props} />
    );

    return Provider;
}
