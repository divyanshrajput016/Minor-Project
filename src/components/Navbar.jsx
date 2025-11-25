import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useData } from '../context/DataContext';
import { Menu, X, Dumbbell } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Navbar() {
    const { currentUser, logout } = useAuth();
    const { isAdminAuthenticated } = useData();
    const [isOpen, setIsOpen] = useState(false);
    const navigate = useNavigate();

    async function handleLogout() {
        try {
            await logout();
            navigate('/login');
        } catch {
            console.error("Failed to log out");
        }
    }

    useGSAP(() => {
        gsap.from(".nav-item", {
            y: -20,
            opacity: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: "power2.out"
        });
    }, []);

    return (
        <nav className="bg-gym-black text-white p-4 sticky top-0 z-50 border-b border-gym-gray">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="flex items-center space-x-2 text-2xl font-bold text-gym-red nav-item">
                    <Dumbbell size={32} />
                    <span>FitForge</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center space-x-8">
                    <Link to="/" className="hover:text-gym-red transition-colors nav-item">Home</Link>
                    <Link to="/calculator" className="hover:text-gym-red transition-colors nav-item">Nutrition</Link>
                    <Link to="/blog" className="hover:text-gym-red transition-colors nav-item">Blog</Link>
                    <Link to="/videos" className="hover:text-gym-red transition-colors nav-item">Videos</Link>
                    <Link to="/membership" className="hover:text-gym-red transition-colors nav-item">Membership</Link>
                    <Link to="/admin" className="hover:text-gym-red transition-colors nav-item">Admin</Link>

                    {currentUser ? (
                        <button
                            onClick={handleLogout}
                            className="bg-gym-red px-4 py-2 rounded hover:bg-red-700 transition-colors nav-item"
                        >
                            Logout
                        </button>
                    ) : (
                        <div className="flex space-x-4 nav-item">
                            <Link to="/login" className="hover:text-gym-red transition-colors">Login</Link>
                            <Link to="/signup" className="bg-gym-red px-4 py-2 rounded hover:bg-red-700 transition-colors">Sign Up</Link>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-white nav-item"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden mt-4 flex flex-col space-y-4 bg-gym-dark p-4 rounded-lg">
                    <Link to="/" className="hover:text-gym-red transition-colors" onClick={() => setIsOpen(false)}>Home</Link>
                    <Link to="/calculator" className="hover:text-gym-red transition-colors" onClick={() => setIsOpen(false)}>Nutrition</Link>
                    <Link to="/blog" className="hover:text-gym-red transition-colors" onClick={() => setIsOpen(false)}>Blog</Link>
                    <Link to="/videos" className="hover:text-gym-red transition-colors" onClick={() => setIsOpen(false)}>Videos</Link>
                    <Link to="/membership" className="hover:text-gym-red transition-colors" onClick={() => setIsOpen(false)}>Membership</Link>
                    <Link to="/admin" className="hover:text-gym-red transition-colors" onClick={() => setIsOpen(false)}>Admin</Link>
                    {currentUser ? (
                        <button
                            onClick={() => { handleLogout(); setIsOpen(false); }}
                            className="bg-gym-red px-4 py-2 rounded hover:bg-red-700 transition-colors text-left"
                        >
                            Logout
                        </button>
                    ) : (
                        <div className="flex flex-col space-y-2">
                            <Link to="/login" className="hover:text-gym-red transition-colors" onClick={() => setIsOpen(false)}>Login</Link>
                            <Link to="/signup" className="bg-gym-red px-4 py-2 rounded hover:bg-red-700 transition-colors text-center" onClick={() => setIsOpen(false)}>Sign Up</Link>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
}
