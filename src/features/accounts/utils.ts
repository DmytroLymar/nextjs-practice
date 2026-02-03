const ALLOWED = new Set(['UAH', 'USD', 'EUR', 'PLN', 'GBP']);

export function normalizeCurrency(v: string) {
    return v.trim().toUpperCase();
}

export function validateCurrency(v: string) {
    const code = normalizeCurrency(v);
    if (!/^[A-Z]{3}$/.test(code)) return 'Currency must be 3 letters (e.g. UAH, USD, EUR)';
    if (!ALLOWED.has(code)) return `Unsupported currency. Allowed: ${Array.from(ALLOWED).join(', ')}`;
    return null;
}

export function formatMoney(value: number, currency: string) {
    const code = (currency || 'UAH').toUpperCase();
    try {
        return new Intl.NumberFormat(undefined, { style: 'currency', currency: code }).format(value);
    } catch {
        return `${value.toFixed(2)} ${code}`;
    }
}

export function formatDate(iso: string) {
    try {
        return new Date(iso).toLocaleString();
    } catch {
        return iso;
    }
}

export function calcBalances(records: Array<{ accountId: string; amount: number; type: 'income' | 'expense' }>) {
    const map: Record<string, number> = {};
    for (const rec of records ?? []) {
        const sign = rec.type === 'income' ? 1 : -1;
        map[rec.accountId] = (map[rec.accountId] ?? 0) + sign * Number(rec.amount);
    }
    return map;
}
