
'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { NAV_LINKS } from '@/constants/status';
import { Eye, LogOut, User } from 'lucide-react';
import { useSession, signOut } from 'next-auth/react';

export const Navbar = () => {
    const { data: session } = useSession();
    const pathname = usePathname();
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    const isAdmin = session?.user?.email === 'admin@vistracker.com';
    const filteredLinks = (mounted && isAdmin) ? NAV_LINKS : NAV_LINKS.filter(link => link.path !== '/settings');

    const handleLogout = () => {
        signOut({ callbackUrl: '/login' });
    };

    if (!mounted || pathname === '/login') {
        return null;
    }

    return (
        <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
                <div className="flex items-center gap-2">
                    <Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-90">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-sm shadow-blue-200">
                            <Eye className="h-6 w-6 text-white" />
                        </div>
                        <span className="text-2xl font-bold tracking-tight text-gray-900">
                            Vis<span className="text-blue-600">Tracker</span>
                        </span>
                    </Link>
                </div>

                <div className="hidden lg:flex lg:items-center lg:gap-1">
                    {filteredLinks.map((link) => {
                        const isActive = pathname === link.path || (link.path !== '/' && pathname.startsWith(link.path));
                        return (
                            <Link
                                key={link.path}
                                href={link.path}
                                className={cn(
                                    "relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-lg",
                                    isActive
                                        ? "text-blue-600 bg-blue-50/50"
                                        : "text-gray-600 hover:text-blue-500 hover:bg-gray-50/80"
                                )}
                            >
                                {link.label}
                                {isActive && (
                                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600 mx-4 rounded-full" />
                                )}
                            </Link>
                        );
                    })}
                </div>

                <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-full bg-gray-100 flex items-center justify-center">
                        <User className="h-5 w-5 text-gray-500" />
                    </div>
                    <button
                        onClick={handleLogout}
                        className="flex h-10 w-10 items-center justify-center rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-all duration-200"
                        title="Cerrar Sesión"
                    >
                        <LogOut className="h-5 w-5" />
                    </button>
                </div>
            </div>
        </nav>
    );
};
