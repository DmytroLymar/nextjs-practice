'use client';

import * as React from 'react';
import { DataTypeProvider } from '@devexpress/dx-react-grid';
import { MenuItem, Select } from '@mui/material';
import type { RecordType } from '@/src/features/transactions/types';

type EditorProps<T> = { value?: T; onValueChange: (next: T) => void };
type FormatterProps<T> = { value?: T };

const TypeFormatter: React.FC<FormatterProps<RecordType>> = ({ value }) => (
    <span className='capitalize'>{value ?? '—'}</span>
);

const TypeEditor: React.FC<EditorProps<RecordType>> = ({ value, onValueChange }) => (
    <Select
        size='small'
        value={(value ?? 'expense') satisfies RecordType}
        onChange={(e) => onValueChange(e.target.value as RecordType)}
    >
        <MenuItem value='expense'>expense</MenuItem>
        <MenuItem value='income'>income</MenuItem>
    </Select>
);

export const TypeProvider: React.FC<{ for: string[] }> = (props) => (
    <DataTypeProvider formatterComponent={TypeFormatter} editorComponent={TypeEditor} {...props} />
);
