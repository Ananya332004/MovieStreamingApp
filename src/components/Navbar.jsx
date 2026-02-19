import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiBell, FiChevronDown, FiLogOut, FiUser } from 'react-icons/fi';
import { getCurrentUser, logout } from '../services/authService';

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [profileOpen, setProfileOpen] = useState(false);
    const navigate = useNavigate();
    const user = getCurrentUser();
    const searchRef = useRef(null);
    const profileRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (profileRef.current && !profileRef.current.contains(e.target)) {
                setProfileOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
            setSearchOpen(false);
            setSearchQuery('');
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav
            id="main-navbar"
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? 'bg-black/95 backdrop-blur-sm shadow-lg shadow-black/30'
                    : 'bg-gradient-to-b from-black/80 to-transparent'
                }`}
        >
            <div className="max-w-[1800px] mx-auto px-4 md:px-12 flex items-center justify-between h-16 md:h-[68px]">
                {/* Left Section */}
                <div className="flex items-center gap-6 md:gap-10">
                    {/* Logo */}
                    <Link to="/home" className="flex-shrink-0" id="nav-logo">
                        <span className="text-[#e50914] font-black text-2xl md:text-3xl tracking-tighter">
                            CINEVAULT
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    <ul className="hidden md:flex items-center gap-5 text-sm">
                        <li>
                            <Link
                                to="/home"
                                className="text-white font-medium hover:text-gray-300 transition-colors"
                            >
                                Home
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/home"
                                className="text-gray-400 hover:text-gray-300 transition-colors"
                            >
                                TV Shows
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/home"
                                className="text-gray-400 hover:text-gray-300 transition-colors"
                            >
                                Movies
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/home"
                                className="text-gray-400 hover:text-gray-300 transition-colors"
                            >
                                New & Popular
                            </Link>
                        </li>
                        <li>
                            <Link
                                to="/home"
                                className="text-gray-400 hover:text-gray-300 transition-colors"
                            >
                                My List
                            </Link>
                        </li>
                    </ul>
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-4 md:gap-5">
                    {/* Search */}
                    <form onSubmit={handleSearch} className="relative flex items-center">
                        {searchOpen && (
                            <input
                                ref={searchRef}
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Titles, people, genres"
                                className="bg-black/80 border border-white/40 text-white text-sm px-3 py-1.5 w-48 md:w-64 rounded-sm outline-none focus:border-white placeholder-gray-500 transition-all animate-fade-in"
                                autoFocus
                                id="search-input"
                            />
                        )}
                        <button
                            type="button"
                            onClick={() => {
                                setSearchOpen(!searchOpen);
                                if (!searchOpen) setTimeout(() => searchRef.current?.focus(), 100);
                            }}
                            className="text-white hover:text-gray-300 transition-colors p-1"
                            id="search-toggle"
                        >
                            <FiSearch size={20} />
                        </button>
                    </form>

                    {/* Notifications */}
                    <button className="text-white hover:text-gray-300 transition-colors relative" id="notification-btn">
                        <FiBell size={20} />
                        <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#e50914] text-[10px] text-white rounded-full flex items-center justify-center font-bold">
                            3
                        </span>
                    </button>

                    {/* Profile Dropdown */}
                    <div className="relative" ref={profileRef}>
                        <button
                            onClick={() => setProfileOpen(!profileOpen)}
                            className="flex items-center gap-2 group"
                            id="profile-toggle"
                        >
                            <div className="w-8 h-8 rounded bg-gradient-to-br from-[#e50914] to-[#b20710] flex items-center justify-center text-white font-bold text-sm uppercase">
                                {user?.name?.charAt(0) || 'U'}
                            </div>
                            <FiChevronDown
                                size={14}
                                className={`text-white transition-transform duration-200 ${profileOpen ? 'rotate-180' : ''
                                    }`}
                            />
                        </button>

                        {profileOpen && (
                            <div className="absolute right-0 top-12 w-56 bg-black/95 border border-gray-700 rounded shadow-2xl py-2 animate-fade-in" id="profile-dropdown">
                                <div className="px-4 py-3 border-b border-gray-700">
                                    <p className="text-white text-sm font-semibold">{user?.name || 'User'}</p>
                                    <p className="text-gray-400 text-xs mt-0.5">{user?.email || ''}</p>
                                </div>
                                <button className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 flex items-center gap-3 transition-colors">
                                    <FiUser size={16} />
                                    Account
                                </button>
                                <button
                                    onClick={handleLogout}
                                    className="w-full text-left px-4 py-2.5 text-sm text-gray-300 hover:text-white hover:bg-white/5 flex items-center gap-3 transition-colors"
                                    id="logout-btn"
                                >
                                    <FiLogOut size={16} />
                                    Sign Out
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
