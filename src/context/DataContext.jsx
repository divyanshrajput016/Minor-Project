import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export function useData() {
    return useContext(DataContext);
}

const INITIAL_BLOGS = [
    {
        id: 1,
        title: "10 Tips for Building Muscle Fast",
        excerpt: "Discover the secrets to hypertrophy and how to maximize your gains in the gym with these proven strategies.",
        image: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop",
        date: "Nov 25, 2025",
        author: "John Doe",
        category: "Training"
    },
    {
        id: 2,
        title: "The Ultimate Guide to Macro Tracking",
        excerpt: "Learn how to count calories and macros effectively to reach your body composition goals without starving.",
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=2053&auto=format&fit=crop",
        date: "Nov 22, 2025",
        author: "Jane Smith",
        category: "Nutrition"
    },
    {
        id: 3,
        title: "Why Rest Days Are Crucial",
        excerpt: "Overtraining can kill your progress. Here's why taking time off is just as important as hitting the iron.",
        image: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop",
        date: "Nov 20, 2025",
        author: "Mike Johnson",
        category: "Recovery"
    },
    {
        id: 4,
        title: "Best Supplements for 2025",
        excerpt: "Navigating the supplement industry can be tough. We break down what works and what's a waste of money.",
        image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?q=80&w=2070&auto=format&fit=crop",
        date: "Nov 18, 2025",
        author: "Sarah Lee",
        category: "Supplements"
    }
];

const INITIAL_VIDEOS = [
    { id: 1, title: "Full Body HIIT Workout", url: "https://www.youtube.com/embed/ml6cT4AZdqI", category: "HIIT" },
    { id: 2, title: "10 Min Abs Workout", url: "https://www.youtube.com/embed/1f8yoFFdkcY", category: "Core" },
    { id: 3, title: "Upper Body Strength", url: "https://www.youtube.com/embed/AnYl6Nk9GOA", category: "Strength" },
    { id: 4, title: "30 Min Yoga Flow", url: "https://www.youtube.com/embed/sTANio_2E0Q", category: "Yoga" },
    { id: 5, title: "Leg Day Workout", url: "https://www.youtube.com/embed/I9t8r4X7y9w", category: "Strength" },
    { id: 6, title: "Cardio Kickboxing", url: "https://www.youtube.com/embed/j64BBgBGNIU", category: "Cardio" },
    { id: 7, title: "Back & Biceps", url: "https://www.youtube.com/embed/6IdOLoICyyg", category: "Strength" },
    { id: 8, title: "15 Min Meditation", url: "https://www.youtube.com/embed/inpok4MKVLM", category: "Mindfulness" },
];

export function DataProvider({ children }) {
    const [blogs, setBlogs] = useState(() => {
        const savedBlogs = localStorage.getItem('fitforge_blogs');
        return savedBlogs ? JSON.parse(savedBlogs) : INITIAL_BLOGS;
    });

    const [videos, setVideos] = useState(() => {
        const savedVideos = localStorage.getItem('fitforge_videos');
        return savedVideos ? JSON.parse(savedVideos) : INITIAL_VIDEOS;
    });

    useEffect(() => {
        localStorage.setItem('fitforge_blogs', JSON.stringify(blogs));
    }, [blogs]);

    useEffect(() => {
        localStorage.setItem('fitforge_videos', JSON.stringify(videos));
    }, [videos]);

    const addBlog = (blog) => {
        setBlogs([blog, ...blogs]);
    };

    const deleteBlog = (id) => {
        setBlogs(blogs.filter(blog => blog.id !== id));
    };

    const addVideo = (video) => {
        setVideos([video, ...videos]);
    };

    const deleteVideo = (id) => {
        setVideos(videos.filter(video => video.id !== id));
    };

    const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
        return localStorage.getItem('fitforge_admin_auth') === 'true';
    });

    useEffect(() => {
        localStorage.setItem('fitforge_admin_auth', isAdminAuthenticated);
    }, [isAdminAuthenticated]);

    const adminLogin = () => setIsAdminAuthenticated(true);
    const adminLogout = () => setIsAdminAuthenticated(false);

    const value = {
        blogs,
        addBlog,
        deleteBlog,
        videos,
        addVideo,
        deleteVideo,
        isAdminAuthenticated,
        adminLogin,
        adminLogout
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
}
