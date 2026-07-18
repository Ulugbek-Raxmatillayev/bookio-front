'use client'
export const dynamic = 'force-dynamic';

import AppCTA from "@/components/sections/AppCTA";
import Categories from "@/components/sections/Categories";
import Hero from "@/components/sections/Hero";
import HowItWorks from "@/components/sections/HowWorks";
import Listings from "@/components/sections/Listings";
import Pricing from "@/components/sections/Pricing";
import Testimonials from "@/components/sections/Testimonial";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import { useEffect } from 'react'
// Suppress missing type declaration for 'aos'
// @ts-expect-error AOS type declarations are not bundled in this project
import AOS from 'aos'
import 'aos/dist/aos.css'

export default function Home() {
    useEffect(() => {
        const isMobile = () => {
            if (typeof window === 'undefined') return false;

            return (
                window.innerWidth < 768 ||
                /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
                    navigator.userAgent
                )
            );
        };

        AOS.init({
            duration: 800,
            once: true,
            easing: 'ease-out-cubic',
            offset: 80,
            disable: isMobile(),
        });

        if (isMobile()) {
            AOS.refresh();
        }
    }, []);

    return (
        <main >
            {/* //Hero  */}
            <Hero />

            {/* How it works section */}
            <HowItWorks />

            {/* Categories section */}
            <Categories />

            {/* Listings */}
            <Listings/>

            {/* Why choose us */}
            <WhyChooseUs />

            {/* Testimonials */}
            <Testimonials />

            {/* Pricing */}
            <Pricing />

            {/* CTA */}
            <AppCTA />
        </main>
    )
}