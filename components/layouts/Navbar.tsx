"use client";

import { useTranslations } from 'next-intl';
import { Link, useRouter } from '@/i18n/navigation';
import { Menu, X, Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import clsx from "clsx";
import { getAccountButtonLabel, getDashboardPath, getStoredAuthSession } from "@/libs/authRoutes";
import LanguageSwitcher from './LanguageSwitcher';

export default function Navbar() {
    const t = useTranslations('Navigation');
    const navItems = ['stadiums', 'restaurants', 'dentistry', 'gym', 'beauty'].map((key) => ({
        title: t(key),
        href: '#'
    }));
    const [active, setActive] = useState('');
    const [mobileOpen, setMobileOpen] = useState(false);
    const [authSession, setAuthSession] = useState(() => getStoredAuthSession());
    const [partnerStatus, setPartnerStatus] = useState<string | null>(null);
    const [visible, setVisible] = useState(true);
    const [scrolled, setScrolled] = useState(false);
    const router = useRouter();
    const [mounted, setMounted] = useState(false);

    // Scroll behaviour
    useEffect(() => {
        let lastScroll = 0;
        const handleScroll = () => {
            const current = window.scrollY;
            setScrolled(current > 10);
            if (current > lastScroll && current > 120) {
                setVisible(false);
            } else {
                setVisible(true);
            }
            lastScroll = current;
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Mobile body scroll lock
    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileOpen]);

    // Close mobile on resize
    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 1024) {
                setMobileOpen(false);
            }
        };
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Auth session sync
    useEffect(() => {
        const syncAuthSession = () => {
            setAuthSession(getStoredAuthSession());
        };
        syncAuthSession();
        window.addEventListener("storage", syncAuthSession);
        return () => window.removeEventListener("storage", syncAuthSession);
    }, []);

    // Partner status sync
    useEffect(() => {
        const syncPartnerStatus = () => {
            const status = localStorage.getItem('partnerStatus');
            setPartnerStatus(status);
        };
        syncPartnerStatus();
        window.addEventListener("storage", syncPartnerStatus);
        return () => window.removeEventListener("storage", syncPartnerStatus);
    }, []);

    const handleAccountButtonClick = () => {
        if (!authSession.isAuthenticated || !authSession.role) {
            router.push("/login");
            return;
        }
        router.push(getDashboardPath(authSession.role));
    };

    const accountButtonLabel = getAccountButtonLabel(authSession.role);

    const handleStatusClick = () => {
        router.push('/bussiness/proccess');
    };

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return null;
    }

    const isAuthenticated = authSession.isAuthenticated;
    const isPartnerPending = !isAuthenticated && partnerStatus === 'pending';
    const showStatusButton = isPartnerPending;

    return (
        <>
            <header
                className={clsx(
                    "fixed left-1/2 top-2 rounded-3xl z-90 w-[95%] max-w-7xl -translate-x-1/2 transition-all duration-500",
                    visible ? "translate-y-0 opacity-100" : "-translate-y-32 opacity-0"
                )}
            >
                <div
                    className={clsx(
                        "flex h-20 items-center justify-between rounded-3xl border px-8 transition-all duration-500",
                        scrolled
                            ? "border-white/30 bg-white/70 shadow-2xl backdrop-blur-2xl"
                            : "border-white/10 bg-white/55 backdrop-blur-xl"
                    )}
                >
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600 via-sky-500 to-indigo-600 text-lg font-bold text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-6">
                            B
                        </div>
                        <div className="leading-tight">
                            <h1 className="text-xl font-bold tracking-tight text-slate-900">
                                Book.<span className="text-[#60A5FA]">io</span>
                            </h1>
                            <p className="text-xs text-slate-500">{t('brand')}</p>
                        </div>
                    </Link>

                    {/* Desktop nav */}
                    <nav className="hidden items-center gap-10 lg:flex">
                        {navItems.map((item) => (
                            <Link
                                key={item.title}
                                href={item.href}
                                onClick={() => setActive(item.title)}
                                className={clsx(
                                    "relative text-[15px] font-medium transition-all duration-300",
                                    active === item.title ? "text-blue-600" : "text-slate-600 hover:text-blue-600"
                                )}
                            >
                                {item.title}
                                {active === item.title && (
                                    <span className="absolute -bottom-2 left-0 h-[3px] w-full rounded-full bg-blue-600" />
                                )}
                            </Link>
                        ))}
                    </nav>

                    {/* Right side - desktop */}
                    <div className="flex items-center gap-3">
                        <LanguageSwitcher />

                        {!isAuthenticated ? (
                            showStatusButton ? (
                                <>
                                    <button
                                        className="hidden rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-blue-400/40 lg:block"
                                        onClick={() => router.push('/login')}
                                    >
                                        {t("login")}
                                    </button>
                                    <button
                                        onClick={handleStatusClick}
                                        className={clsx(
                                            "hidden lg:flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-orange-400/40",
                                            "animate-pulse"
                                        )}
                                    >
                                        <Loader2 size={16} className="animate-spin" />
                                        {t('statusButton') || "So‘rov holati"}
                                    </button>
                                </>
                            ) : (
                                <>
                                    <button
                                        className="hidden rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium transition hover:bg-slate-100 lg:block"
                                        onClick={() => router.push('/register')}
                                    >
                                        {t("register")}
                                    </button>
                                    <button
                                        className="hidden rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-blue-400/40 lg:block"
                                        onClick={() => router.push('/login')}
                                    >
                                        {t("login")}
                                    </button>
                                </>
                            )
                        ) : (
                            // Autentifikatsiya qilingan – faqat Account
                            <button
                                className="hidden rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-blue-400/40 lg:block"
                                onClick={handleAccountButtonClick}
                            >
                                {accountButtonLabel}
                            </button>
                        )}

                        {/* Mobile menu toggle */}
                        <button
                            type="button"
                            aria-label="Open mobile menu"
                            aria-expanded={mobileOpen}
                            onClick={() => setMobileOpen(true)}
                            className="relative z-[70] flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 transition hover:bg-slate-100 lg:hidden"
                        >
                            <Menu size={22} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Drawer */}
            <div
                onClick={() => setMobileOpen(false)}
                className={clsx(
                    "fixed inset-0 z-[60] bg-black/40 backdrop-blur-md transition-opacity duration-300 lg:hidden",
                    mobileOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
                )}
            />

            <aside
                className={clsx(
                    "fixed right-0 top-0 z-[70] flex h-dvh w-[340px] max-w-[90vw] flex-col border-l border-white/20 bg-white/80 backdrop-blur-3xl shadow-[0_20px_80px_rgba(0,0,0,.18)] transition-transform duration-300 lg:hidden",
                    mobileOpen ? "translate-x-0" : "translate-x-full"
                )}
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-slate-200/70 p-6">
                    <div>
                        <h2 className="text-xl font-bold">Book.io</h2>
                        <p className="text-sm text-slate-500">Universal Booking</p>
                    </div>
                    <button
                        type="button"
                        aria-label="Close mobile menu"
                        onClick={() => setMobileOpen(false)}
                        className="flex h-11 w-11 items-center justify-center rounded-xl transition hover:bg-slate-100"
                    >
                        <X />
                    </button>
                </div>

                {/* Links */}
                <nav className="flex-1 px-6 py-8">
                    <div className="space-y-2">
                        {navItems.map((item) => (
                            <div key={item.title}>
                                <Link
                                    href={item.href}
                                    onClick={() => {
                                        setActive(item.title);
                                        setMobileOpen(false);
                                    }}
                                    className={clsx(
                                        "group relative flex items-center rounded-2xl px-5 py-4 text-[15px] font-medium transition-all duration-300",
                                        active === item.title
                                            ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg"
                                            : "text-slate-700 hover:bg-slate-100"
                                    )}
                                >
                                    {active === item.title && (
                                        <span className="absolute left-0 top-1/2 h-7 w-1 -translate-y-1/2 rounded-r-full bg-white" />
                                    )}
                                    <span className="ml-2">{item.title}</span>
                                </Link>
                            </div>
                        ))}
                    </div>
                </nav>

                {/* Footer - mobile */}
                <div className="border-t border-slate-200/70 p-6">
                    {!isAuthenticated ? (
                        showStatusButton ? (
                            <>
                                <button
                                    className="mb-3 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 font-semibold text-white shadow-xl transition-all duration-300 hover:scale-[1.02]"
                                    onClick={() => {
                                        setMobileOpen(false);
                                        router.push('/login');
                                    }}
                                >
                                    {t("login") || "Login"}
                                </button>
                                <button
                                    onClick={() => {
                                        setMobileOpen(false);
                                        handleStatusClick();
                                    }}
                                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 py-3 font-semibold text-white shadow-xl transition-all duration-300 hover:scale-[1] animate-pulse"
                                >
                                    <Loader2 size={18} className="animate-spin" />
                                    {t('statusButton') || "So‘rov holati"}
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    className="mb-3 w-full rounded-2xl border border-slate-300 py-3 font-medium transition-all hover:bg-slate-100"
                                    onClick={() => {
                                        setMobileOpen(false);
                                        router.push('/register');
                                    }}
                                >
                                    {t("register")}
                                </button>
                                <button
                                    className="mb-3 w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 font-semibold text-white shadow-xl transition-all duration-300 hover:scale-[1.02]"
                                    onClick={() => {
                                        setMobileOpen(false);
                                        router.push('/login');
                                    }}
                                >
                                    {t("login") || "Login"}
                                </button>
                            </>
                        )
                    ) : (
                        // Autentifikatsiya qilingan
                        <button
                            className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 py-3 font-semibold text-white shadow-xl transition-all duration-300 hover:scale-[1.02]"
                            onClick={() => {
                                setMobileOpen(false);
                                handleAccountButtonClick();
                            }}
                        >
                            {accountButtonLabel}
                        </button>
                    )}
                </div>
            </aside>
        </>
    );
}
