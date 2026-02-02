import type { Account } from '@/src/features/accounts/types';
import { formatDate, formatMoney } from '@/src/features/accounts/utils';

type Props = {
    accounts: Account[];
    balances: Record<string, number>;
    onEdit: (a: Account) => void;
    onDelete: (id: string) => void;
};

export function AccountsTable({ accounts, balances, onEdit, onDelete }: Props) {
    return (
        <div className='overflow-x-auto'>
            <table className='w-full text-sm'>
                <thead className='text-left text-zinc-500'>
                    <tr className='border-b'>
                        <th className='py-2 pr-3'>Name</th>
                        <th className='py-2 pr-3'>Balance</th>
                        <th className='py-2 pr-3'>Created</th>
                        <th className='py-2 pr-3 w-40'>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {accounts.map((a) => (
                        <tr key={a.id} className='border-b last:border-b-0'>
                            <td className='py-2 pr-3 font-medium'>{a.name}</td>
                            <td className='py-2 pr-3 font-medium'>{formatMoney(balances[a.id] ?? 0, a.currency)}</td>
                            <td className='py-2 pr-3 text-zinc-600'>{formatDate(a.createdAt)}</td>
                            <td className='py-2 pr-3'>
                                <div className='flex gap-2'>
                                    <button className='underline' onClick={() => onEdit(a)}>
                                        Edit
                                    </button>
                                    <button className='underline text-red-600' onClick={() => onDelete(a.id)}>
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
