import React, { useState, useRef } from 'react';
import { useData } from '../context/DataContext';
import { Lock, Plus, Trash2, FileText, Video, ArrowRight, User } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Admin() {
    const {
        blogs, addBlog, deleteBlog,
        videos, addVideo, deleteVideo,
        isAdminAuthenticated, adminLogin, adminLogout
    } = useData();

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [activeTab, setActiveTab] = useState('blogs');

    // Blog Form State
    const [blogForm, setBlogForm] = useState({
        title: '',
        excerpt: '',
        image: '',
        category: '',
        author: 'Admin'
    });

    // Video Form State
    const [videoForm, setVideoForm] = useState({
        title: '',
        url: '',
        category: ''
    });

    const handleLogin = (e) => {
        e.preventDefault();
        if (username === 'divyansh@123' && password === 'acro@123') {
            adminLogin();
            setError('');
        } else {
            setError('Invalid credentials');
        }
    };

    const handleAddBlog = (e) => {
        e.preventDefault();
        const newBlog = {
            id: Date.now(),
            ...blogForm,
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
        };
        addBlog(newBlog);
        setBlogForm({ title: '', excerpt: '', image: '', category: '', author: 'Admin' });
    };

    const handleAddVideo = (e) => {
        e.preventDefault();
        let embedUrl = videoForm.url;
        if (embedUrl.includes('watch?v=')) {
            embedUrl = embedUrl.replace('watch?v=', 'embed/');
        } else if (embedUrl.includes('youtu.be/')) {
            embedUrl = embedUrl.replace('youtu.be/', 'youtube.com/embed/');
        }

        const newVideo = {
            id: Date.now(),
            ...videoForm,
            url: embedUrl
        };
        addVideo(newVideo);
        setVideoForm({ title: '', url: '', category: '' });
    };

    const containerRef = useRef();
    const formRef = useRef();
    const imageRef = useRef();

    useGSAP(() => {
        if (!isAdminAuthenticated && containerRef.current) {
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
        }
    }, [isAdminAuthenticated]);

    if (!isAdminAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gym-black p-4 md:p-8">
                <div ref={containerRef} className="w-full max-w-6xl min-h-[600px] h-auto bg-gym-dark rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row border border-gym-gray/30">

                    {/* Left Side - Image & Branding */}
                    <div ref={imageRef} className="hidden md:flex w-1/2 relative bg-gym-black flex-col justify-between p-12">
                        <div className="absolute inset-0">
                            <img
                                src="https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=2070&auto=format&fit=crop"
                                alt="Admin Dashboard"
                                className="w-full h-full object-cover opacity-60"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-gym-black via-gym-black/40 to-transparent"></div>
                        </div>

                        <div className="relative z-10">
                            <div className="flex items-center space-x-2 text-gym-red mb-8">
                                <Lock size={40} />
                                <span className="text-3xl font-bold text-white">FitForge Admin</span>
                            </div>
                        </div>

                        <div className="relative z-10 mb-12">
                            <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
                                Control Your <br />
                                <span className="text-gym-red">Empire.</span>
                            </h2>
                            <p className="text-gray-300 text-lg max-w-md">
                                Manage content, track analytics, and oversee the FitForge platform from one central hub.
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
                            <h2 className="text-3xl font-bold text-white mb-2 form-item">Admin Access</h2>
                            <p className="text-gray-400 mb-8 form-item">
                                Please enter your credentials to access the dashboard.
                            </p>

                            {error && <div className="bg-red-500/10 border border-red-500/50 text-red-200 p-4 rounded-xl mb-6 form-item flex items-center"><span className="mr-2">⚠️</span>{error}</div>}

                            <form onSubmit={handleLogin} className="space-y-5">
                                <div className="space-y-2 form-item">
                                    <label className="text-sm font-medium text-gray-300">Username</label>
                                    <div className="relative">
                                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                        <input
                                            type="text"
                                            value={username}
                                            onChange={(e) => setUsername(e.target.value)}
                                            required
                                            className="w-full bg-gym-black/50 border border-gym-gray rounded-xl py-3 pl-10 pr-4 text-white focus:border-gym-red focus:ring-1 focus:ring-gym-red focus:outline-none transition-all"
                                            placeholder="Enter username"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2 form-item">
                                    <label className="text-sm font-medium text-gray-300">Password</label>
                                    <div className="relative">
                                        <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                                        <input
                                            type="password"
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                            required
                                            className="w-full bg-gym-black/50 border border-gym-gray rounded-xl py-3 pl-10 pr-4 text-white focus:border-gym-red focus:ring-1 focus:ring-gym-red focus:outline-none transition-all"
                                            placeholder="••••••••"
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-gym-red hover:bg-red-700 text-white font-bold py-3 px-4 rounded-xl transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center space-x-2 form-item shadow-lg shadow-gym-red/20"
                                >
                                    <span>Access Dashboard</span>
                                    <ArrowRight size={20} />
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-10 px-4 container mx-auto">
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-white">Admin Dashboard</h1>
                <button onClick={adminLogout} className="text-gray-400 hover:text-white">Logout</button>
            </div>

            <div className="flex space-x-4 mb-8 border-b border-gray-700 pb-4">
                <button
                    onClick={() => setActiveTab('blogs')}
                    className={`flex items-center space-x-2 px-4 py-2 rounded transition-colors ${activeTab === 'blogs' ? 'bg-gym-red text-white' : 'text-gray-400 hover:text-white'}`}
                >
                    <FileText size={20} /> <span>Manage Blogs</span>
                </button>
                <button
                    onClick={() => setActiveTab('videos')}
                    className={`flex items-center space-x-2 px-4 py-2 rounded transition-colors ${activeTab === 'videos' ? 'bg-gym-red text-white' : 'text-gray-400 hover:text-white'}`}
                >
                    <Video size={20} /> <span>Manage Videos</span>
                </button>
            </div>

            {activeTab === 'blogs' ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Add Blog Form */}
                    <div className="lg:col-span-1">
                        <div className="bg-gym-dark p-6 rounded-xl border border-gym-gray sticky top-24">
                            <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                                <Plus size={20} className="mr-2 text-gym-red" /> Add New Post
                            </h2>
                            <form onSubmit={handleAddBlog} className="space-y-4">
                                <input
                                    type="text"
                                    placeholder="Title"
                                    value={blogForm.title}
                                    onChange={e => setBlogForm({ ...blogForm, title: e.target.value })}
                                    className="w-full bg-gym-black border border-gym-gray rounded p-2 text-white focus:border-gym-red focus:outline-none"
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="Category"
                                    value={blogForm.category}
                                    onChange={e => setBlogForm({ ...blogForm, category: e.target.value })}
                                    className="w-full bg-gym-black border border-gym-gray rounded p-2 text-white focus:border-gym-red focus:outline-none"
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="Image URL"
                                    value={blogForm.image}
                                    onChange={e => setBlogForm({ ...blogForm, image: e.target.value })}
                                    className="w-full bg-gym-black border border-gym-gray rounded p-2 text-white focus:border-gym-red focus:outline-none"
                                    required
                                />
                                <textarea
                                    placeholder="Excerpt / Content"
                                    value={blogForm.excerpt}
                                    onChange={e => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                                    className="w-full bg-gym-black border border-gym-gray rounded p-2 text-white focus:border-gym-red focus:outline-none h-32"
                                    required
                                />
                                <button type="submit" className="w-full bg-gym-red hover:bg-red-700 text-white font-bold py-2 rounded transition-colors">
                                    Publish Post
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Blog List */}
                    <div className="lg:col-span-2 space-y-4">
                        {blogs.map(blog => (
                            <div key={blog.id} className="bg-gym-dark p-4 rounded-xl border border-gym-gray flex justify-between items-start">
                                <div className="flex space-x-4">
                                    <img src={blog.image} alt={blog.title} className="w-24 h-24 object-cover rounded" />
                                    <div>
                                        <h3 className="text-xl font-bold text-white">{blog.title}</h3>
                                        <p className="text-sm text-gym-red mb-1">{blog.category} • {blog.date}</p>
                                        <p className="text-gray-400 text-sm line-clamp-2">{blog.excerpt}</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => deleteBlog(blog.id)}
                                    className="text-gray-500 hover:text-red-500 p-2"
                                >
                                    <Trash2 size={20} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Add Video Form */}
                    <div className="lg:col-span-1">
                        <div className="bg-gym-dark p-6 rounded-xl border border-gym-gray sticky top-24">
                            <h2 className="text-xl font-bold text-white mb-4 flex items-center">
                                <Plus size={20} className="mr-2 text-gym-red" /> Add New Video
                            </h2>
                            <form onSubmit={handleAddVideo} className="space-y-4">
                                <input
                                    type="text"
                                    placeholder="Video Title"
                                    value={videoForm.title}
                                    onChange={e => setVideoForm({ ...videoForm, title: e.target.value })}
                                    className="w-full bg-gym-black border border-gym-gray rounded p-2 text-white focus:border-gym-red focus:outline-none"
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="YouTube URL"
                                    value={videoForm.url}
                                    onChange={e => setVideoForm({ ...videoForm, url: e.target.value })}
                                    className="w-full bg-gym-black border border-gym-gray rounded p-2 text-white focus:border-gym-red focus:outline-none"
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="Category"
                                    value={videoForm.category}
                                    onChange={e => setVideoForm({ ...videoForm, category: e.target.value })}
                                    className="w-full bg-gym-black border border-gym-gray rounded p-2 text-white focus:border-gym-red focus:outline-none"
                                    required
                                />
                                <button type="submit" className="w-full bg-gym-red hover:bg-red-700 text-white font-bold py-2 rounded transition-colors">
                                    Add Video
                                </button>
                            </form>
                        </div>
                    </div>

                    {/* Video List */}
                    <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
                        {videos.map(video => (
                            <div key={video.id} className="bg-gym-dark rounded-xl overflow-hidden border border-gym-gray">
                                <div className="relative pt-[56.25%] bg-black">
                                    <iframe
                                        src={video.url}
                                        className="absolute top-0 left-0 w-full h-full"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                                <div className="p-4 flex justify-between items-start">
                                    <div>
                                        <h3 className="font-bold text-white">{video.title}</h3>
                                        <span className="text-xs text-gym-red uppercase">{video.category}</span>
                                    </div>
                                    <button
                                        onClick={() => deleteVideo(video.id)}
                                        className="text-gray-500 hover:text-red-500"
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
