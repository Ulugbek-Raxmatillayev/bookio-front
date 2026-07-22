'use client';

import Footer from "@/components/layouts/Footer";
import Navbar from "@/components/layouts/Navbar";
import { CurrentUserProvider } from "@/components/providers/CurrentUserProvider";
import { usePathname } from "next/navigation";

export default function PubliicShell({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const showNavbar = pathname === "/";

    return (
        <CurrentUserProvider>
            {showNavbar && <Navbar />}
            {children}
            <Footer />
        </CurrentUserProvider>
    );
}
