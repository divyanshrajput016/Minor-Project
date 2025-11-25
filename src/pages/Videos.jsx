import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useData } from '../context/DataContext';

export default function Videos() {
    const { videos } = useData();
    const containerRef = useRef();

    useGSAP(() => {
        gsap.from(".video-card", {
            y: 50,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out"
        });
    }, { scope: containerRef, dependencies: [videos] });

    return (
        <div className="min-h-screen pt-20 pb-10 px-4 container mx-auto text-white">
            <div className="flex justify-between items-center mb-10">
                <h1 className="text-4xl font-bold text-gym-red">Workout Library</h1>
            </div>

            {/* Video Grid */}
            <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {videos.length === 0 && <p className="text-center text-gray-400 col-span-full">No videos found.</p>}
                {videos.map((video) => (
                    <div key={video.id} className="video-card bg-gym-dark rounded-xl overflow-hidden border border-gym-gray hover:border-gym-red transition-all duration-300 shadow-lg">
                        <div className="relative pt-[56.25%] bg-black">
                            <iframe
                                src={video.url}
                                title={video.title}
                                className="absolute top-0 left-0 w-full h-full"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                            ></iframe>
                        </div>
                        <div className="p-4">
                            <div className="flex justify-between items-start">
                                <div>
                                    <span className="text-xs font-bold text-gym-red uppercase tracking-wider">{video.category}</span>
                                    <h3 className="text-xl font-bold mt-1 mb-2">{video.title}</h3>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
