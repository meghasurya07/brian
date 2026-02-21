import { useRef, useState, useLayoutEffect } from 'react';
import HeroSection from "../Components/AboutPage/HeroSection";
import WhoSection from "../Components/AboutPage/WhoSection";
import TechnicalSection from '../Components/AboutPage/TechnicalSection';
import ResultsSection from '../Components/AboutPage/ResultsSection';
import AdvisorSection from '../Components/AboutPage/AdvisorSection';
import ApprochSection from '../Components/AboutPage/ApprochSection';
import ApprochMobileSection from '../Components/AboutPage/ApprochMobileSection';
import ResultsMobileSection from '../Components/AboutPage/ResultsMobileSection';
import Footer from '../Core/Footer';

export default function AboutPage() {
    const heroRef = useRef(null);
    const [stickyOffset, setStickyOffset] = useState(0);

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
            <main className="relative w-full overflow-x-hidden">
                <div
                    ref={heroRef}
                    className="w-full z-0"
                // style={{ top: stickyOffset }}
                >
                    <HeroSection />
                </div>
                <div className="relative z-10 w-full bg-[#ffffff]">
                    <div className="relative w-full h-full bg-linear-to-b from-[#0A2C69] to-transparent from-5% to-50% block md:hidden">
                        <WhoSection />
                    </div>
                    <div className="relative w-full h-full bg-linear-to-b from-[#0A2C69] to-transparent hidden md:block">
                        <WhoSection />
                    </div>
                </div>
                <div className="relative z-10 w-full h-full bg-white">
                    <TechnicalSection />
                    <div className="md:block hidden"><ResultsSection /></div>
                    <div className="md:hidden block"><ResultsMobileSection /></div>
                    <AdvisorSection />
                    <div className="hidden md:block"><ApprochSection /></div>
                    <div className="block md:hidden"><ApprochMobileSection /></div>
                </div>
            </main>
            <Footer />
        </>
    )
}
