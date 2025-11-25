import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Link } from 'react-router-dom';

export default function Home() {
    const heroRef = useRef();
    const textRef = useRef();

    useGSAP(() => {
        const tl = gsap.timeline();

        tl.from(heroRef.current, {
            opacity: 0,
            duration: 1,
            ease: "power2.inOut"
        })
            .from(".hero-text", {
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: "power3.out"
            }, "-=0.5");

    }, { scope: heroRef });

    return (
        <div className="min-h-screen bg-gym-black text-white">
            {/* Hero Section */}
            <div ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gym-black z-10"></div>
                {/* Placeholder for Hero Image - using a dark overlay for now */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center opacity-50"></div>

                <div className="relative z-20 text-center px-4 max-w-4xl mx-auto" ref={textRef}>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 hero-text text-transparent bg-clip-text bg-gradient-to-r from-white to-gym-gray">
                        TRANSFORM YOUR <span className="text-gym-red">BODY</span>
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 text-gray-300 hero-text">
                        Join the ultimate fitness community. Track nutrition, get expert advice, and achieve your goals.
                    </p>
                    <div className="flex flex-col md:flex-row justify-center gap-4 hero-text">
                        <Link to="/signup" className="bg-gym-red hover:bg-red-700 text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105">
                            Start Your Journey
                        </Link>
                        <Link to="/membership" className="bg-transparent border-2 border-white hover:bg-white hover:text-gym-black text-white font-bold py-3 px-8 rounded-full transition-all transform hover:scale-105">
                            View Plans
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features Section Placeholder */}
            <div className="py-20 px-4 container mx-auto">
                <h2 className="text-4xl font-bold text-center mb-12 text-gym-red">Why Choose Us?</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { title: "Expert Nutrition", desc: "Track your macros and get personalized meal plans." },
                        { title: "Premium Content", desc: "Access hundreds of workout videos and guides." },
                        { title: "Community", desc: "Join like-minded individuals on the same journey." }
                    ].map((feature, index) => (
                        <div key={index} className="bg-gym-dark p-6 rounded-lg border border-gym-gray hover:border-gym-red transition-colors">
                            <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                            <p className="text-gray-400">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
