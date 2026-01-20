import { gqlFetch } from '@/src/lib/gqlFetch.server';
import { SpendingChart } from '../components/SpendingChart';
import { RecordsGrid } from '../components/RecordsGrid';

type Data = {
    categories: { id: string; name: string }[];
    records: { id: string; date: string; amount: number; type: string; categoryId: string; note?: string | null }[];
};

const QUERY = /* GraphQL */ `
    query {
        categories {
            id
            name
        }
        records {
            id
            date
            amount
            type
            categoryId
            note
        }
    }
`;

export default async function HomePage() {
    const data = await gqlFetch<Data>(QUERY);

    return (
        <main className='mx-auto max-w-5xl p-6 space-y-6'>
            <h1 className='text-2xl font-bold'>Finance Tracker (MVP)</h1>

            <section className='rounded-xl border p-4'>
                <h2 className='font-semibold mb-2'>Categories</h2>
                <ul className='list-disc pl-5'>
                    {data.categories.map((c) => (
                        <li key={c.id}>{c.name}</li>
                    ))}
                </ul>
            </section>

            <section className='rounded-xl border p-4'>
                <h2 className='font-semibold mb-2'>Records</h2>
                <div className='space-y-1 text-sm'>
                    {data.records.map((r) => (
                        <div key={r.id} className='flex gap-3'>
                            <span className='w-28 text-zinc-500'>{r.date}</span>
                            <span className='w-20'>{r.type}</span>
                            <span className='w-24'>{r.amount}</span>
                            <span className='text-zinc-500'>{r.note}</span>
                        </div>
                    ))}
                </div>
            </section>
            <section className='rounded-xl border p-4'>
                <SpendingChart />
            </section>
            <section className='rounded-xl border p-4'>
                <RecordsGrid />
            </section>
        </main>
    );
}
