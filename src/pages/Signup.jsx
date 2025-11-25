import React, { useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Dumbbell, Mail, Lock, User, ArrowRight } from 'lucide-react';

export default function Signup() {
    const emailRef = useRef();
    const passwordRef = useRef();
    const passwordConfirmRef = useRef();
    const { signup } = useAuth();
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const containerRef = useRef();
    const formRef = useRef();
    const imageRef = useRef();

    useGSAP(() => {
        const tl = gsap.timeline();

        tl.from(imageRef.current, {
            x: -50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        })
            .from(formRef.current, {
                x: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            }, "-=0.8")
            .from(".form-item", {
                y: 20,
                opacity: 0,
                duration: 0.5,
                stagger: 0.1,
                ease: "power2.out"
            }, "-=0.5");
    }, { scope: containerRef });

    async function handleSubmit(e) {
        e.preventDefault();

        if (passwordRef.current.value !== passwordConfirmRef.current.value) {
            return setError('Passwords do not match');
        }

        try {
            setError('');
            setLoading(true);
            await signup(emailRef.current.value, passwordRef.current.value);
            navigate('/');
        } catch (err) {
            setError('Failed to create an account: ' + err.message);
        }
        setLoading(false);
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gym-black p-4 md:p-8">
            <div ref={containerRef} className="w-full max-w-6xl h-[800px] bg-gym-dark rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row border border-gym-gray/30">

                {/* Left Side - Image & Branding */}
                <div ref={imageRef} className="hidden md:flex w-1/2 relative bg-gym-black flex-col justify-between p-12">
                    <div className="absolute inset-0">
                        <img
                            src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
                            alt="Gym Motivation"
                            className="w-full h-full object-cover opacity-60"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gym-black via-gym-black/40 to-transparent"></div>
                    </div>

                    <div className="relative z-10">
                        <Link to="/" className="flex items-center space-x-2 text-gym-red mb-8">
                            <Dumbbell size={40} />
                            <span className="text-3xl font-bold text-white">FitForge</span>
                        </Link>
                    </div>

                    <div className="relative z-10 mb-12">
                        <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
                            Start Your <br />
                            <span className="text-gym-red">Fitness Journey</span> <br />
                            Today.
                        </h2>
                        <p className="text-gray-300 text-lg max-w-md">
                            Join thousands of others who are transforming their bodies and minds with FitForge.
                        </p>
                    </div>

                    <div className="relative z-10 flex space-x-2">
                        <div className="w-12 h-1 bg-gym-red rounded-full"></div>
                        <div className="w-2 h-1 bg-gray-600 rounded-full"></div>
                        <div className="w-2 h-1 bg-gray-600 rounded-full"></div>
                    </div>
                </div>

                {/* Right Side - Form */}
                <div ref={formRef} className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center bg-gym-dark relative">
                    <div className="max-w-md mx-auto w-full">
                        <h2 className="text-3xl font-bold text-white mb-2 form-item">Create an account</h2>
                        <p className="text-gray-400 mb-8 form-item">
                            Already have an account? <Link to="/login" className="text-gym-red hover:underline font-medium">Log in</Link>
                        </p>

                        {error && <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-xl mb-6 form-item flex items-center"><span className="mr-2">⚠️</span>{error}</div>}

                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div className="grid grid-cols-2 gap-4 form-item">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300">First name</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                        <input
                                            type="text"
                                            className="w-full bg-gym-black/50 border border-gym-gray rounded-xl py-3 pl-10 pr-4 text-white focus:border-gym-red focus:ring-1 focus:ring-gym-red focus:outline-none transition-all"
                                            placeholder="John"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-gray-300">Last name</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                        <input
                                            type="text"
                                            className="w-full bg-gym-black/50 border border-gym-gray rounded-xl py-3 pl-10 pr-4 text-white focus:border-gym-red focus:ring-1 focus:ring-gym-red focus:outline-none transition-all"
                                            placeholder="Doe"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-2 form-item">
                                <label className="text-sm font-medium text-gray-300">Email</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                    <input
                                        type="email"
                                        ref={emailRef}
                                        required
                                        className="w-full bg-gym-black/50 border border-gym-gray rounded-xl py-3 pl-10 pr-4 text-white focus:border-gym-red focus:ring-1 focus:ring-gym-red focus:outline-none transition-all"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2 form-item">
                                <label className="text-sm font-medium text-gray-300">Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                    <input
                                        type="password"
                                        ref={passwordRef}
                                        required
                                        className="w-full bg-gym-black/50 border border-gym-gray rounded-xl py-3 pl-10 pr-4 text-white focus:border-gym-red focus:ring-1 focus:ring-gym-red focus:outline-none transition-all"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2 form-item">
                                <label className="text-sm font-medium text-gray-300">Confirm Password</label>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                    <input
                                        type="password"
                                        ref={passwordConfirmRef}
                                        required
                                        className="w-full bg-gym-black/50 border border-gym-gray rounded-xl py-3 pl-10 pr-4 text-white focus:border-gym-red focus:ring-1 focus:ring-gym-red focus:outline-none transition-all"
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            <div className="flex items-center space-x-2 form-item">
                                <input type="checkbox" id="terms" className="rounded border-gray-600 bg-gym-black text-gym-red focus:ring-gym-red" />
                                <label htmlFor="terms" className="text-sm text-gray-400">
                                    I agree to the <a href="#" className="text-white hover:underline">Terms & Conditions</a>
                                </label>
                            </div>

                            <button
                                disabled={loading}
                                type="submit"
                                className="w-full bg-gym-red hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-2 form-item shadow-lg shadow-gym-red/20"
                            >
                                <span>Create account</span>
                                <ArrowRight size={20} />
                            </button>
                        </form>

                        <div className="mt-8 form-item">
                            <div className="relative">
                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-700"></div>
                                </div>
                                <div className="relative flex justify-center text-sm">
                                    <span className="px-2 bg-gym-dark text-gray-500">Or register with</span>
                                </div>
                            </div>

                            <div className="mt-6 grid grid-cols-2 gap-4">
                                <button className="flex items-center justify-center px-4 py-3 border border-gray-600 rounded-xl hover:bg-gray-800 transition-colors text-white">
                                    <svg className="h-5 w-5 mr-2" viewBox="0 0 24 24">
                                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                                    </svg>
                                    Google
                                </button>
                                <button className="flex items-center justify-center px-4 py-3 border border-gray-600 rounded-xl hover:bg-gray-800 transition-colors text-white">
                                    <svg className="h-5 w-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M13.601 2.326A4.499 4.499 0 0017.504 0a4.496 4.496 0 00-4.713 4.766 4.491 4.491 0 00.81 2.44zm-5 9.854c0-4.54 2.379-6.918 6.262-6.918 1.956 0 3.463 1.006 4.391 1.006.928 0 2.333-1.083 3.926-1.083 1.699 0 4.382 1.391 5.528 4.491-2.738 1.313-2.98 5.491.155 7.918-.618 1.776-1.468 3.581-2.624 3.581-1.157 0-1.544-.695-2.893-.695-1.35 0-1.774.695-2.892.695-1.158 0-2.083-1.851-2.855-3.581-1.544-3.471-2.701-5.633-2.701-8.333z" />
                                    </svg>
                                    Apple
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
