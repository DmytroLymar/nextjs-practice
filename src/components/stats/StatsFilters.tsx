import type { Dayjs } from 'dayjs';
import { MenuItem, Select, ToggleButton, ToggleButtonGroup } from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import type { Account, GroupBy } from '@/src/features/stats/types';

type Props = {
    accounts: Account[];
    accountId: string;
    setAccountId: (id: string) => void;

    from: Dayjs;
    setFrom: (v: Dayjs) => void;

    to: Dayjs;
    setTo: (v: Dayjs) => void;

    groupBy: GroupBy;
    setGroupBy: (v: GroupBy) => void;
};

export function StatsFilters({
    accounts,
    accountId,
    setAccountId,
    from,
    setFrom,
    to,
    setTo,
    groupBy,
    setGroupBy
}: Props) {
    return (
        <div className='flex gap-3 flex-wrap items-center'>
            <Select size='small' value={accountId} onChange={(e) => setAccountId(String(e.target.value))} displayEmpty>
                {accounts.map((a) => (
                    <MenuItem key={a.id} value={a.id}>
                        {a.name} ({a.currency})
                    </MenuItem>
                ))}
            </Select>

            <DatePicker
                label='From'
                value={from}
                onChange={(v) => v && setFrom(v)}
                slotProps={{ textField: { size: 'small' } }}
            />
            <DatePicker
                label='To'
                value={to}
                onChange={(v) => v && setTo(v)}
                slotProps={{ textField: { size: 'small' } }}
            />

            <ToggleButtonGroup
                value={groupBy}
                exclusive
                size='small'
                onChange={(_, v: GroupBy | null) => v && setGroupBy(v)}
            >
                <ToggleButton value='day'>Days</ToggleButton>
                <ToggleButton value='month'>Month</ToggleButton>
            </ToggleButtonGroup>
        </div>
    );
}
