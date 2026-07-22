import { NextIntlClientProvider } from "next-intl";
import PubliicShell from "./PubliicShell";

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <NextIntlClientProvider>
            <PubliicShell>{children}</PubliicShell>
        </NextIntlClientProvider>
    );
}
