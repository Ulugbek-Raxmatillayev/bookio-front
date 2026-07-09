'use client'

import { useState } from 'react'
import { SectionHeader } from './Categories'

const venues = [
  {
    imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/0/00/Toshkent_shahrida_joylashgan_Bunyodkor_stadionining_maketi.jpg', name: 'Milliy Stadium',
    location: 'Tashkent, Yunusabad',
    rating: 4.9, reviews: 214,
    price: '800,000 UZS',
    gradient: 'linear-gradient(135deg, #DBEAFE 0%, #BFDBFE 100%)',
    tag: 'Stadium', tagColor: '#2B7AEC',
  },
  {
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRJDHIM-d9foVv7OHhaoi7krBia8FMy00n8mnqjIH8VWUJ0lAw3jVpUF5w&s=10', name: 'Sakura Garden',
    location: 'Tashkent, Chilanzar',
    rating: 4.8, reviews: 187,
    price: '350,000 UZS',
    gradient: 'linear-gradient(135deg, #FEF3C7 0%, #FDE68A 100%)',
    tag: 'Restaurant', tagColor: '#D97706',
  },
  {
    imageUrl: 'https://javohirmedical.com/wp-content/uploads/2024/12/IMG_0008-1.png', name: 'SmilePro Dental',
    location: 'Tashkent, Mirzo Ulugbek',
    rating: 4.7, reviews: 132,
    price: '150,000 UZS',
    gradient: 'linear-gradient(135deg, #D1FAE5 0%, #A7F3D0 100%)',
    tag: 'Dentistry', tagColor: '#27AE60',
  },
  {
    imageUrl: 'https://yt3.googleusercontent.com/ytc/AIdro_k_thmXIf4aE_RBjuBLkJgsd0bGfZEV7JRNGPwX_e1i2A=s900-c-k-c0x00ffffff-no-rj', name: 'Theatre avenue',
    location: 'Tashkent, Mirabad',
    rating: 4.9, reviews: 98,
    price: '250,000 UZS',
    gradient: 'linear-gradient(135deg, #EDE9FE 0%, #DDD6FE 100%)',
    tag: 'Events', tagColor: '#7C3AED',
  },
]

export default function Listings() {
  return (
    <section data-aos="fade-up" className="px-4 pt-6 mb-[32px] md:px-8 md:pt-8">
      <SectionHeader data-aos="fade-up" data-aos-delay="100" title="Popular listings" />
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-7">
        {venues.map((v, index)=>  <div
      key={v.name}
      data-aos="fade-up"
      data-aos-delay={index * 150 + 200}
    >
      <VenueCard {...v} />
    </div>)}
      </div>
    </section>
  )
}

function Stars({ rating }: { rating: number }) {
  return (
    <span style={{ color: '#F59E0B', fontSize: '14px', letterSpacing: '1px' }}>
      {'★'.repeat(Math.floor(rating))}
      {rating % 1 >= 0.5 ? '½' : ''}
    </span>
  )
}

function VenueCard({ imageUrl, name, location, rating, reviews, price, gradient, tag, tagColor }: typeof venues[0]) {
  const [hov, setHov] = useState(false)
  const [btnHov, setBtnHov] = useState(false)
  const [fav, setFav] = useState(false)

  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        backgroundColor: '#FFFFFF',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid #F1F5F9',
        boxShadow: hov
          ? '0 20px 48px rgba(0,0,0,0.10), 0 4px 12px rgba(0,0,0,0.04)'
          : '0 4px 16px rgba(0,0,0,0.04)',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.34,1.56,0.64,1)',
        transform: hov ? 'scale(1.02) translateY(-4px)' : 'scale(1)',
      }}
    >
      {/* Image area */}
      <div style={{ height: '180px', background: gradient, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
        <img src={imageUrl} alt={name} style={{
          width: '100%', height: '100%', objectFit: 'cover',
          transition: 'transform 0.3s',
          transform: hov ? 'scale(1.15) translateY(-4px)' : 'scale(1)',
        }} />

        <span style={{
          position: 'absolute', top: '14px', left: '14px',
          backgroundColor: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(6px)',
          borderRadius: '20px', padding: '4px 12px',
          fontSize: '12px', fontWeight: 600, color: tagColor,
          border: `1px solid ${tagColor}30`,
        }}>{tag}</span>

        <button
          onClick={() => setFav(f => !f)}
          style={{
            position: 'absolute', top: '12px', right: '12px',
            width: '36px', height: '36px', borderRadius: '50%',
            backgroundColor: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(6px)',
            border: '1px solid rgba(226,232,240,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', fontSize: '17px', padding: 0,
            color: fav ? '#EF4444' : '#94A3B8',
            transition: 'transform 0.2s',
            transform: fav ? 'scale(1.2)' : 'scale(1)',
          }}
        >
          {fav ? '♥' : '♡'}
        </button>
      </div>

      {/* Content */}
      <div style={{ padding: '18px 20px 20px' }}>
        <div style={{ fontSize: '18px', fontWeight: 700, color: '#0F172A', marginBottom: '8px' }}>{name}</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '5px', marginBottom: '10px' }}>
          <span style={{ fontSize: '14px' }}>📍</span>
          <span style={{ fontSize: '14px', color: '#64748B' }}>{location}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '14px' }}>
          <Stars rating={rating} />
          <span style={{ fontSize: '14px', fontWeight: 600, color: '#0F172A' }}>{rating.toFixed(1)}</span>
          <span style={{ fontSize: '13px', color: '#64748B' }}>({reviews} reviews)</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '16px' }}>
          <span style={{ fontSize: '18px', fontWeight: 700, color: '#1A3A6B' }}>{price}</span>
          <span style={{ fontSize: '13px', color: '#64748B' }}>/ hour</span>
        </div>
        <button
          onMouseEnter={() => setBtnHov(true)}
          onMouseLeave={() => setBtnHov(false)}
          style={{
            width: '100%',
            backgroundColor: btnHov ? '#2B7AEC' : '#0F172A',
            color: '#FFFFFF', fontSize: '15px', fontWeight: 600,
            padding: '12px', borderRadius: '40px', border: 'none',
            cursor: 'pointer', fontFamily: 'inherit',
            boxShadow: btnHov ? '0 4px 16px rgba(43,122,236,0.35)' : 'none',
            transition: 'all 0.25s',
          }}
        >
          Book Now
        </button>
      </div>
    </div>
  )
}
