type Props = {
    loading: boolean;
    totals: { income: number; expense: number; net: number };
    onReload: () => void;
};

export function StatsTotals({ loading, totals, onReload }: Props) {
    return (
        <div className='rounded-xl border p-4 flex flex-wrap gap-4 text-sm'>
            <div className='min-w-40'>
                <div className='text-zinc-500'>Income</div>
                <div className='font-semibold'>{totals.income.toFixed(2)}</div>
            </div>
            <div className='min-w-40'>
                <div className='text-zinc-500'>Expense</div>
                <div className='font-semibold'>{totals.expense.toFixed(2)}</div>
            </div>
            <div className='min-w-40'>
                <div className='text-zinc-500'>Net</div>
                <div className='font-semibold'>{totals.net.toFixed(2)}</div>
            </div>

            <button className='ml-auto underline text-zinc-700' onClick={onReload} disabled={loading}>
                {loading ? 'Loading…' : 'Reload'}
            </button>
        </div>
    );
}
