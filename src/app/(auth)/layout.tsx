import { Providers } from '@/src/app/providers';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return <Providers initialUser={null}>{children}</Providers>;
}
