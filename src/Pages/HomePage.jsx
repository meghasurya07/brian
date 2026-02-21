import { useRef, useState, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
gsap.registerPlugin(ScrollTrigger);
import HeroSection from '../Components/HomePage/HeroSection';
import JourneySection from '../Components/HomePage/JourneySection';
import MeetSection from '../Components/HomePage/MeetSection';
import HealthPlanSection from '../Components/HomePage/HealthPlanSection';
import CompassSection from '../Components/HomePage/CompassSection';
import Footer from '../Core/Footer';

export default function HomePage() {
    const heroRef = useRef(null);
    const journeyRef = useRef(null);
    const meetRef = useRef(null);
    const [stickyOffset, setStickyOffset] = useState(0);

    useGSAP(() => {
        gsap.to(meetRef.current, {
            opacity: 1,
            duration: 0,
            scrollTrigger: {
                trigger: journeyRef.current,
                start: "bottom bottom",
                toggleActions: "play none none reverse"
            }
        });
    }, { scope: journeyRef });

    useLayoutEffect(() => {
        const updateOffset = () => {
            if (heroRef.current) {
                const wh = window.innerHeight;
                const hh = heroRef.current.offsetHeight;
                setStickyOffset(wh - hh);
            }
        };

        updateOffset();
        window.addEventListener('resize', updateOffset);
        return () => window.removeEventListener('resize', updateOffset);
    }, []);

    return (
        <>
            <main className="relative w-full">
                <div
                    ref={heroRef}
                    className="w-full z-0 sticky"
                    style={{ top: stickyOffset }}
                >
                    <HeroSection />
                </div>

                <div ref={journeyRef} className="relative z-10 bg-[#0A2C69] min-h-screen overflow-hidden">
                    <JourneySection />
                </div>
                <div ref={meetRef} className="relative z-10 w-full bg-[#ffffff] overflow-hidden">
                    <MeetSection />
                </div>
                <div className="relative z-10 w-full bg-[#0a2c69] min-h-screen overflow-hidden">
                    <HealthPlanSection />
                </div>
                <div className="rela>tive z-10 w-full bg-[#ffffff] min-h-screen overflow-hidden">
                    <CompassSection />
                </div>
            </main>
            <Footer />
        </>
    );
}