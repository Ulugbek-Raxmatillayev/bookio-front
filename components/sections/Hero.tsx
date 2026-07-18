'use client'

import { useState } from 'react'
import {useTranslations} from 'next-intl'
import { MapPin, Search, Calendar } from 'lucide-react'
import { MdStadium } from 'react-icons/md'
import { BiSushi } from 'react-icons/bi'
    import { TbMassage } from 'react-icons/tb'
import { CgGym } from 'react-icons/cg'
import { PiHairDryer } from 'react-icons/pi'
import { LiaToothSolid } from 'react-icons/lia'

export default function Hero() {
    const t = useTranslations('Hero')
    const quickTags = [
        { icon: MdStadium, iconColor: '#16A34A', label: t('football') }, { icon: BiSushi, iconColor: '#D97706', label: t('sushi') }, { icon: LiaToothSolid, iconColor: '#2563EB', label: t('checkup') }, { icon: PiHairDryer, iconColor: '#EA580C', label: t('haircut') },
    ]
    const [location, setLocation] = useState('')
    const [category, setCategory] = useState('')
    const [dateTime, setDateTime] = useState('')

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault()
        // Search logic here
        console.log({ location, category, dateTime })
    }

    return (
        <section className="px-4 pt-6 mt-18 md:px-8 md:pt-8">
            <div
                className="mx-auto max-w-[1360px] rounded-[32px] px-6 py-14 md:px-10 md:py-20 bg-[linear-gradient(180deg,#eef2ff_0%,#ffffff_100%)]"
            >
                <div className="mx-auto max-w-3xl text-center">
                    {/* Badge */}
                    <div data-aos="fade-up" data-aos-delay="100" style={{
                        display: 'inline-flex', alignItems: 'center', gap: '8px',
                        background: 'rgba(43,122,236,0.09)', border: '1px solid rgba(43,122,236,0.2)',
                        borderRadius: '30px', padding: '6px 16px', marginBottom: '28px',
                    }}>
                        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#27AE60', display: 'inline-block' }} />
                        <span style={{ fontSize: '13px', color: '#2B7AEC', fontWeight: 600, letterSpacing: '0.2px' }}>
                            {t('badge')}
                        </span>
                    </div>

                    {/* Title */}
                    <h1 data-aos="fade-up" data-aos-delay="200" style={{
                        fontSize: '52px', fontWeight: 700, color: '#1A3A6B',
                        lineHeight: 1.12, margin: '0 0 20px', letterSpacing: '-1.2px',
                        maxWidth: '680px',
                    }}>
                        {t('titleStart')}{' '}
                        <span data-aos-delay="300" data-aos="fade-up" style={{ color: '#2B7AEC', position: 'relative', display: 'inline-block' }}>
                            {t('titleHighlight')}
                            <svg viewBox="0 0 200 10" style={{ position: 'absolute', bottom: '-8px', left: 0, width: '100%', height: '10px', overflow: 'visible' }}>
                                <path d="M3 7 Q50 2 100 7 Q150 12 197 5" fill="none" stroke="#27AE60" strokeWidth="3" strokeLinecap="round" />
                            </svg>
                        </span>
                    </h1>

                    {/* Subtitle */}
                    <p data-aos-delay="400" data-aos="fade-up" className="mx-auto mt-5 max-w-2xl text-base text-slate-600 md:text-lg">
                        {t('description')}
                    </p>
                </div>

                {/* Search Box */}
                <form
                data-aos-delay="500" data-aos="fade-up"
                    onSubmit={handleSearch}
                    className="mx-auto mt-10 max-w-4xl rounded-[28px] bg-white p-3 md:rounded-full"
                    style={{ boxShadow: '0 8px 30px rgba(43, 122, 236, 0.1)' }}
                >
                    <div className="grid grid-cols-1 gap-2 md:grid-cols-[1.2fr_1fr_1fr_auto] md:items-center md:gap-0">
                        {/* Location */}
                        <label data-aos-delay="600" data-aos="fade-up" className="flex items-center gap-3 rounded-2xl px-5 py-3 transition hover:bg-slate-50/50 md:rounded-none md:border-r md:border-[color:var(--brand-border)] md:hover:bg-transparent">
                            <MapPin className="h-5 w-5 shrink-0 text-[color:var(--brand-blue)]" />
                            <div className="min-w-0 flex-1">
                                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                    {t('location')}
                                </div>
                                <input
                                    type="text"
                                    value={location}
                                    onChange={(e) => setLocation(e.target.value)}
                                    className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                                    placeholder={t('locationPlaceholder')}
                                />
                            </div>
                        </label>

                        {/* Category */}
                        <label data-aos-delay="700" data-aos="fade-up" className="flex items-center gap-3 rounded-2xl px-5 py-3 transition hover:bg-slate-50/50 md:rounded-none md:border-r md:border-[color:var(--brand-border)] md:hover:bg-transparent">
                            <Search className="h-5 w-5 shrink-0 text-[color:var(--brand-blue)]" />
                            <div className="min-w-0 flex-1">
                                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                    {t('category')}
                                </div>
                                <input
                                    type="text"
                                    value={category}
                                    onChange={(e) => setCategory(e.target.value)}
                                    className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                                    placeholder={t('categoryPlaceholder')}
                                />
                            </div>
                        </label>

                        {/* Date & Time */}
                        <label data-aos-delay="800" data-aos="fade-up" className="flex items-center gap-3 rounded-2xl px-5 py-3 transition hover:bg-slate-50/50 md:hover:bg-transparent">
                            <Calendar className="h-5 w-5 shrink-0 text-[color:var(--brand-blue)]" />
                            <div className="min-w-0 flex-1">
                                <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                                    {t('dateTime')}
                                </div>
                                <input
                                    type="text"
                                    value={dateTime}
                                    onChange={(e) => setDateTime(e.target.value)}
                                    className="w-full bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                                    placeholder={t('dateTimePlaceholder')}
                                    onFocus={(e) => {
                                        if (!e.target.value) {
                                            e.target.type = 'datetime-local'
                                            e.target.showPicker?.()
                                        }
                                    }}
                                    onBlur={(e) => {
                                        if (!e.target.value) {
                                            e.target.type = 'text'
                                        }
                                    }}
                                />
                            </div>
                        </label>

                        {/* Search Button */}
                        <button
                            type="submit"
                            data-aos-delay="900" data-aos="fade-up"
                            className="mt-1 inline-flex h-14 items-center justify-center gap-2 rounded-2xl bg-[color:#27ae60] px-8 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(39,174,96,0.35)] transition-all hover:scale-[1.02] hover:shadow-[0_12px_30px_rgba(39,174,96,0.45)] active:scale-[0.98] md:mt-0 md:rounded-full"
                        >
                            <Search className="h-4 w-4" />
                            {t('search')}
                        </button>
                    </div>
                </form>

                {/* Quick Tags */}
                <div data-aos-delay="1000" data-aos="fade-up" className="mx-auto mt-6 flex max-w-3xl flex-wrap items-center justify-center gap-2">
                    {quickTags.map((tag) => (
                        <button
                            data-aos-delay="1100" data-aos="fade-up"                
                            key={tag.label}
                            onClick={() => {
                                setCategory(tag.label)
                                // Scroll to search or trigger search
                            }}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--brand-border)] bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 transition-all hover:border-[color:var(--brand-blue)] hover:bg-[color:var(--brand-blue)]/5 hover:text-[color:var(--brand-blue)] hover:shadow-sm active:scale-95"
                        >
                            <span className="text-base" >
                                <tag.icon color={tag.iconColor}/>
                            </span>
                            {tag.label}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    )
}
