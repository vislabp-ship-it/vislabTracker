
'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Package, ClipboardList, Send, Calendar, Landmark, ReceiptText, ArrowLeft, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function EntryPage() {
    const router = useRouter();
    const [formType, setFormType] = useState<'order' | 'task'>('order');
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Form states
    const [orderData, setOrderData] = useState({
        orderNumber: '',
        branch: '',
        invoice: '',
        startDate: new Date().toISOString().split('T')[0],
    });

    const [taskData, setTaskData] = useState({
        description: '',
        daysToDeliver: 1,
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Here we would call the API
        setTimeout(() => {
            setIsSubmitting(false);
            router.push('/');
        }, 1000);
    };

    return (
        <main className="min-h-screen bg-[#fcfcfd] py-12 px-6">
            <div className="max-w-4xl mx-auto">

                <button
                    onClick={() => router.back()}
                    className="flex items-center gap-2 text-gray-400 font-bold hover:text-blue-600 transition-colors mb-8 group"
                >
                    <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
                    Volver al Panel
                </button>

                <header className="mb-12">
                    <h1 className="text-5xl font-black tracking-tight text-gray-900 mb-2">Nuevo Registro</h1>
                    <p className="text-xl font-medium text-gray-400">Ingresa una nueva orden de producción o una tarea directa</p>
                </header>

                {/* Type Toggle */}
                <div className="flex p-2 bg-gray-100/50 backdrop-blur rounded-[2rem] mb-10 max-w-md shadow-inner border border-black/5">
                    <button
                        onClick={() => setFormType('order')}
                        className={cn(
                            "flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-black transition-all",
                            formType === 'order' ? "bg-white text-blue-600 shadow-md ring-1 ring-black/5" : "text-gray-400 hover:text-gray-600"
                        )}
                    >
                        <Package className="h-5 w-5" />
                        Nueva Orden
                    </button>
                    <button
                        onClick={() => setFormType('task')}
                        className={cn(
                            "flex-1 flex items-center justify-center gap-2 py-4 rounded-2xl font-black transition-all",
                            formType === 'task' ? "bg-white text-purple-600 shadow-md ring-1 ring-black/5" : "text-gray-400 hover:text-gray-600"
                        )}
                    >
                        <ClipboardList className="h-5 w-5" />
                        Nueva Tarea
                    </button>
                </div>

                <div className="bg-white p-12 rounded-[3.5rem] shadow-2xl shadow-gray-200 border border-gray-100">
                    <form onSubmit={handleSubmit} className="space-y-8">

                        {formType === 'order' ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 text-sm font-black text-gray-700 ml-1">
                                        <Package className="h-4 w-4 opacity-40" />
                                        Número de Orden
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={orderData.orderNumber}
                                        onChange={(e) => setOrderData({ ...orderData, orderNumber: e.target.value })}
                                        placeholder="Ej. 25489"
                                        className="w-full h-16 px-6 bg-gray-50 border-0 rounded-2xl focus:ring-4 focus:ring-blue-100 transition-all text-lg font-bold placeholder:text-gray-300"
                                    />
                                </div>

                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 text-sm font-black text-gray-700 ml-1">
                                        <Landmark className="h-4 w-4 opacity-40" />
                                        Sucursal
                                    </label>
                                    <select
                                        required
                                        value={orderData.branch}
                                        onChange={(e) => setOrderData({ ...orderData, branch: e.target.value })}
                                        className="w-full h-16 px-6 bg-gray-50 border-0 rounded-2xl focus:ring-4 focus:ring-blue-100 transition-all text-lg font-bold"
                                    >
                                        <option value="">Selecciona sucursal</option>
                                        <option value="Central">Central</option>
                                        <option value="Norte">Norte</option>
                                        <option value="Sur">Sur</option>
                                    </select>
                                </div>

                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 text-sm font-black text-gray-700 ml-1">
                                        <ReceiptText className="h-4 w-4 opacity-40" />
                                        Factura
                                    </label>
                                    <input
                                        type="text"
                                        required
                                        value={orderData.invoice}
                                        onChange={(e) => setOrderData({ ...orderData, invoice: e.target.value })}
                                        placeholder="Ej. FAC-001"
                                        className="w-full h-16 px-6 bg-gray-50 border-0 rounded-2xl focus:ring-4 focus:ring-blue-100 transition-all text-lg font-bold placeholder:text-gray-300"
                                    />
                                </div>

                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 text-sm font-black text-gray-700 ml-1">
                                        <Calendar className="h-4 w-4 opacity-40" />
                                        Fecha de Inicio
                                    </label>
                                    <input
                                        type="date"
                                        required
                                        value={orderData.startDate}
                                        onChange={(e) => setOrderData({ ...orderData, startDate: e.target.value })}
                                        className="w-full h-16 px-6 bg-gray-50 border-0 rounded-2xl focus:ring-4 focus:ring-blue-100 transition-all text-lg font-bold"
                                    />
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-8">
                                <div className="space-y-3">
                                    <label className="flex items-center gap-2 text-sm font-black text-gray-700 ml-1">
                                        <ClipboardList className="h-4 w-4 opacity-40" />
                                        Descripción de la Tarea
                                    </label>
                                    <textarea
                                        required
                                        value={taskData.description}
                                        onChange={(e) => setTaskData({ ...taskData, description: e.target.value })}
                                        placeholder="¿Qué necesitas hacer?"
                                        className="w-full h-32 p-6 bg-gray-50 border-0 rounded-[2rem] focus:ring-4 focus:ring-purple-100 transition-all text-lg font-bold placeholder:text-gray-300 resize-none"
                                    />
                                </div>

                                <div className="space-y-3 max-w-sm">
                                    <label className="flex items-center gap-2 text-sm font-black text-gray-700 ml-1">
                                        <Clock className="h-4 w-4 opacity-40" />
                                        Días para completar
                                    </label>
                                    <input
                                        type="number"
                                        min="1"
                                        required
                                        value={taskData.daysToDeliver}
                                        onChange={(e) => setTaskData({ ...taskData, daysToDeliver: parseInt(e.target.value) })}
                                        className="w-full h-16 px-6 bg-gray-50 border-0 rounded-2xl focus:ring-4 focus:ring-purple-100 transition-all text-lg font-bold"
                                    />
                                </div>
                            </div>
                        )}

                        <div className="pt-6">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={cn(
                                    "w-full h-20 rounded-[2rem] text-xl font-black text-white shadow-2xl transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-3",
                                    formType === 'order'
                                        ? "bg-blue-600 hover:bg-blue-700 shadow-blue-200"
                                        : "bg-purple-600 hover:bg-purple-700 shadow-purple-200"
                                )}
                            >
                                {isSubmitting ? (
                                    "Procesando..."
                                ) : (
                                    <>
                                        <Send className="h-6 w-6" />
                                        Finalizar y Guardar
                                    </>
                                )}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </main>
    );
}
