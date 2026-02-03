'use client';

import * as React from 'react';
import { DataTypeProvider } from '@devexpress/dx-react-grid';
import { TextField } from '@mui/material';

type EditorProps<T> = { value?: T; onValueChange: (next: T) => void };
type FormatterProps<T> = { value?: T };

const CategoryFormatter: React.FC<FormatterProps<string>> = ({ value }) => <span>{value ?? '—'}</span>;

const CategoryEditor: React.FC<EditorProps<string>> = ({ value, onValueChange }) => (
    <TextField
        size='small'
        value={value ?? ''}
        onChange={(e) => onValueChange(e.target.value)}
        placeholder='Type category…'
    />
);

export const CategoryProvider: React.FC<{ for: string[] }> = (props) => (
    <DataTypeProvider formatterComponent={CategoryFormatter} editorComponent={CategoryEditor} {...props} />
);
