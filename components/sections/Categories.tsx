'use client'
import { useState } from 'react'
import {useTranslations} from 'next-intl'
import {
  Building2,
  UtensilsCrossed,
  Dumbbell,
  Hotel,
  Sparkles,
} from "lucide-react";

import { FaTooth } from "react-icons/fa";
import { FaSpa } from "react-icons/fa";
import { MdEventSeat } from "react-icons/md";
import { TbMassage } from 'react-icons/tb';
const categoryStyles = [
  {
    icon: Building2,
    bg: "#DBEAFE",
    iconColor: "#2563EB",
  },
  {
    icon: UtensilsCrossed,
    bg: "#FEF3C7",
    iconColor: "#D97706",
  },
  {
    icon: FaTooth,
    bg: "#D1FAE5",
    iconColor: "#16A34A",
  },
  {
    icon: Dumbbell,
    bg: "#EDE9FE",
    iconColor: "#7C3AED",
  },
  {
    icon: Sparkles,
    bg: "#FCE7F3",
    iconColor: "#DB2777",
  },
  {
    icon: MdEventSeat,
    bg: "#FFF7ED",
    iconColor: "#EA580C",
  },
  {
    icon: Hotel,
    bg: "#F0F9FF",
    iconColor: "#0284C7",
  },
];

export default function Categories() {
  const t = useTranslations('Marketing.categories')
  const categories = categoryStyles.map((category, index) => ({...category, title: t(`items.${index}.title`), count: t(`items.${index}.count`)}))
  return (
    <section className="px-4 pt-6 mb-[32px] md:px-8 md:pt-8">
      <div data-aos="fade-up" data-aos-delay="100"><SectionHeader title={t('title')} /></div>
      <div className="mx-auto grid max-w-[1360px] grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-8">
        {categories.map((c, index) => (
          <div data-aos="zoom-out" data-aos-delay={index * 100 + 200} key={c.title}>
            <CategoryCard {...c} />
          </div>
        ))}
      </div>
    </section>
  )
}

export function SectionHeader({ title, hideSub, ...aosProps }: { title: string; hideSub?: boolean; [key: string]: unknown }) {
  return (
    <div {...aosProps} style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '32px',
    }}>
      <h2 className="text-[24px] md:text-[32px] font-semibold text-[#1A3A6B] m-0 tracking-[-0.6px]">
        {title}
      </h2>
      {!hideSub && (
        <div data-aos="fade-left">
          <ViewAllLink  />
        </div>
      )}
    </div>
  )
}

function ViewAllLink() {
  const t = useTranslations('Common')
  const [hov, setHov] = useState(false)
  return (
    <a
      href="#"
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        fontSize: '15px', fontWeight: 500, color: '#2B7AEC', textDecoration: 'none',
        display: 'flex', alignItems: 'center', gap: hov ? '8px' : '4px',
        transition: 'gap 0.2s',
      }}
    >
      {t('viewAll')} <span>→</span>
    </a>
  )
}

function CategoryCard({
  icon: Icon,
  title,
  count,
  bg,
  iconColor,
}: { icon: typeof categoryStyles[number]['icon']; title: string; count: string; bg: string; iconColor: string }) {
  const [hov, setHov] = useState(false);

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      className="cursor-pointer rounded-[20px] border border-slate-100 bg-white px-3 py-6 text-center transition-all duration-300"
      style={{
        border: hov ? `1px solid ${iconColor}35` : undefined,
        boxShadow: hov
          ? `0 12px 32px rgba(0,0,0,.08), 0 0 0 3px ${iconColor}12`
          : "0 2px 8px rgba(0,0,0,.04)",
        transform: hov
          ? "translateY(-8px) scale(1.03)"
          : "translateY(0) scale(1)",
      }}
    >
      <div
        className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-200"
        style={{
          backgroundColor: bg,
          transform: hov ? "scale(1.12) rotate(-5deg)" : "scale(1)",
        }}
      >
        <Icon size={28} color={iconColor} />
      </div>

      <h3 className="mb-1 text-sm font-semibold text-slate-900">
        {title}
      </h3>

      <p className="text-xs text-slate-500">
        {count}
      </p>
    </div>
  );
}
