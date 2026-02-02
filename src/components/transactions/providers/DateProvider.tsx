'use client';

import * as React from 'react';
import { DataTypeProvider } from '@devexpress/dx-react-grid';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import dayjs, { type Dayjs } from 'dayjs';

type EditorProps<T> = { value?: T; onValueChange: (next: T) => void };
type FormatterProps<T> = { value?: T };

const DateFormatter: React.FC<FormatterProps<string>> = ({ value }) => <span>{value ?? '—'}</span>;

const DateEditor: React.FC<EditorProps<string>> = ({ value, onValueChange }) => {
    const v: Dayjs | null = value ? dayjs(value) : null;

    return (
        <DatePicker
            value={v}
            onChange={(newValue) => onValueChange(newValue ? newValue.format('YYYY-MM-DD') : '')}
            slotProps={{ textField: { size: 'small', fullWidth: true } }}
        />
    );
};

export const DateProvider: React.FC<{ for: string[] }> = (props) => (
    <DataTypeProvider formatterComponent={DateFormatter} editorComponent={DateEditor} {...props} />
);
