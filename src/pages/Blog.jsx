import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { useData } from '../context/DataContext';

export default function Blog() {
    const containerRef = useRef();
    const { blogs } = useData();

    useGSAP(() => {
        gsap.from(".blog-card", {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: containerRef.current,
                start: "top 80%"
            }
        });
    }, { scope: containerRef, dependencies: [blogs] });

    return (
        <div className="min-h-screen pt-20 pb-10 px-4 container mx-auto text-white">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gym-red">Fitness Insights</h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    Stay up to date with the latest training tips, nutrition advice, and industry news.
                </p>
            </div>

            <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
                {blogs.map((post) => (
                    <article key={post.id} className="blog-card group bg-gym-dark rounded-xl overflow-hidden border border-gym-gray hover:border-gym-red transition-all duration-300 hover:shadow-2xl hover:shadow-gym-red/20">
                        <div className="relative h-64 overflow-hidden">
                            <img
                                src={post.image}
                                alt={post.title}
                                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute top-4 left-4 bg-gym-red text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                {post.category}
                            </div>
                        </div>

                        <div className="p-6">
                            <div className="flex items-center text-sm text-gray-400 mb-4 space-x-4">
                                <div className="flex items-center">
                                    <Calendar size={16} className="mr-2 text-gym-red" />
                                    {post.date}
                                </div>
                                <div className="flex items-center">
                                    <User size={16} className="mr-2 text-gym-red" />
                                    {post.author}
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold mb-3 group-hover:text-gym-red transition-colors">
                                {post.title}
                            </h2>

                            <p className="text-gray-400 mb-6 line-clamp-2">
                                {post.excerpt}
                            </p>

                            <button className="flex items-center text-gym-red font-bold hover:text-white transition-colors group/btn">
                                Read Article <ArrowRight size={18} className="ml-2 transform group-hover/btn:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </article>
                ))}
            </div>
        </div>
    );
}
