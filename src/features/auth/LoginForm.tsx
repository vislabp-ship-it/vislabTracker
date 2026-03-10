
'use client';

import React, { useState } from 'react';
import { signIn } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Eye, Lock, User, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export const LoginForm = () => {
    const router = useRouter();
    const [id, setId] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (isLoading) return;

        setIsLoading(true);
        setError('');

        try {
            const res = await signIn('credentials', {
                id,
                password,
                redirect: false
            });

            if (res?.error) {
                setError('ID o contraseña incorrectos');
                setIsLoading(false);
            } else if (res?.ok) {
                router.push('/');
                // Don't set isLoading to false here to prevent rapid double-clicks while redirecting
            } else {
                setError('Error desconocido al iniciar sesión');
                setIsLoading(false);
            }
        } catch (err) {
            console.error("Login Error:", err);
            setError('Ocurrió un error de red al iniciar sesión');
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="text-center space-y-2">
                <div className="inline-flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-600 shadow-2xl shadow-blue-200 mb-4">
                    <Eye className="h-10 w-10 text-white" />
                </div>
                <h1 className="text-4xl font-black tracking-tighter text-gray-900">Bienvenido a VisTracker</h1>
                <p className="text-lg font-medium text-gray-400">Control maestro de órdenes de producción</p>
            </div>

            <div className="p-10 rounded-[2.5rem] bg-white shadow-2xl shadow-gray-200 border border-gray-100 backdrop-blur-sm">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">ID de Usuario</label>
                        <div className="relative group">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors">
                                <User className="h-5 w-5" />
                            </div>
                            <input
                                type="text"
                                required
                                value={id}
                                onChange={(e) => setId(e.target.value)}
                                className="w-full h-14 pl-12 pr-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-blue-100 transition-all font-medium text-gray-900 placeholder:text-gray-300"
                                placeholder="Ingresa tu ID"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">Contraseña</label>
                        <div className="relative group">
                            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors">
                                <Lock className="h-5 w-5" />
                            </div>
                            <input
                                type="password"
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full h-14 pl-12 pr-4 bg-gray-50 border-0 rounded-2xl focus:ring-2 focus:ring-blue-100 transition-all font-medium text-gray-900 placeholder:text-gray-300"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    {error && (
                        <div className="p-4 rounded-xl bg-red-50 text-red-600 text-sm font-bold text-center border border-red-100 animate-shake">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isLoading}
                        className="w-full h-14 bg-gray-900 text-white rounded-2xl font-black text-lg shadow-xl shadow-gray-200 transition-all hover:bg-gray-800 active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                        {isLoading ? (
                            <Loader2 className="h-6 w-6 animate-spin" />
                        ) : (
                            "Iniciar Sesión"
                        )}
                    </button>
                </form>
            </div>

            <p className="text-center text-sm font-medium text-gray-400">
                ¿Has olvidado tu acceso? Contacta a sistemas
            </p>
        </div>
    );
};
