'use client'
import { useState } from 'react'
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
const categories = [
  {
    icon: Building2,
    title: "Stadiums",
    count: "12 places",
    bg: "#DBEAFE",
    iconColor: "#2563EB",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurants",
    count: "48 places",
    bg: "#FEF3C7",
    iconColor: "#D97706",
  },
  {
    icon: FaTooth,
    title: "Dentistry",
    count: "19 places",
    bg: "#D1FAE5",
    iconColor: "#16A34A",
  },
  {
    icon: Dumbbell,
    title: "Gym",
    count: "23 places",
    bg: "#EDE9FE",
    iconColor: "#7C3AED",
  },
  {
    icon: Sparkles,
    title: "Beauty",
    count: "35 places",
    bg: "#FCE7F3",
    iconColor: "#DB2777",
  },
  {
    icon: MdEventSeat,
    title: "Events",
    count: "8 places",
    bg: "#FFF7ED",
    iconColor: "#EA580C",
  },
  {
    icon: Hotel,
    title: "Hotels",
    count: "31 places",
    bg: "#F0F9FF",
    iconColor: "#0284C7",
  },
];

export default function Categories() {
  return (
    <section className="px-4 pt-6 mb-[32px] md:px-8 md:pt-8">
      <div data-aos="fade-up" data-aos-delay="100"><SectionHeader title="Categories" /></div>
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

export function SectionHeader({ title, hideSub, ...aosProps }: { title: string; hideSub?: boolean; [key: string]: any }) {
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
      View all <span>→</span>
    </a>
  )
}

function CategoryCard({
  icon: Icon,
  title,
  count,
  bg,
  iconColor,
}: typeof categories[0]) {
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
