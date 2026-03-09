
'use client';

import React, { useState } from 'react';
import { Order, Task } from '@/types/order';
import { OrderCard } from '@/components/orders/OrderCard';
import { OrderStatus, STATUS_LABELS } from '@/constants/status';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { ChevronDown, ChevronRight, Plus, ListTodo, Layers, Timer } from 'lucide-react';

// Mock Data
const MOCK_ORDERS: Order[] = [
    {
        id: '1',
        orderNumber: '25401',
        branch: 'Central',
        invoice: 'INV-001',
        startDate: new Date().toISOString(),
        status: OrderStatus.PENDING,
        observations: 'Urgente para cliente VIP',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '2',
        orderNumber: '25402',
        branch: 'Norte',
        invoice: 'INV-002',
        startDate: new Date(Date.now() - 86400000).toISOString(),
        status: OrderStatus.PRODUCTION,
        observations: '',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: '3',
        orderNumber: '25403',
        branch: 'Sur',
        invoice: 'INV-003',
        startDate: new Date(Date.now() - 86400000 * 2).toISOString(),
        status: OrderStatus.REWORKS,
        observations: 'Error en medida de cilindro',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

const MOCK_TASKS: Task[] = [
    {
        id: 't1',
        description: 'Revisar inventario de bases',
        daysToDeliver: 3,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    },
    {
        id: 't2',
        description: 'Mantenimiento de máquina de teñido',
        daysToDeliver: 1,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    }
];

const StatusGroup = ({
    status,
    orders,
    isOpen,
    onToggle
}: {
    status: OrderStatus,
    orders: Order[],
    isOpen: boolean,
    onToggle: () => void
}) => {
    if (status === OrderStatus.DELIVERED) return null;

    return (
        <div className="mb-4 bg-white/40 ring-1 ring-black/5 rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:shadow-md">
            <button
                onClick={onToggle}
                className="flex w-full items-center justify-between p-4 hover:bg-white/60 transition-colors"
            >
                <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-sm ring-1 ring-black/5">
                        {isOpen ? <ChevronDown className="h-5 w-5 text-gray-500" /> : <ChevronRight className="h-5 w-5 text-gray-500" />}
                    </div>
                    <span className="text-lg font-bold text-gray-800">{STATUS_LABELS[status]}</span>
                    <span className="flex h-5 items-center justify-center rounded-full bg-blue-100 px-2.5 text-xs font-black text-blue-700">
                        {orders.length}
                    </span>
                </div>
            </button>

            {isOpen && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-4 p-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    {orders.length > 0 ? (
                        orders.map(order => (
                            <OrderCard key={order.id} order={order} />
                        ))
                    ) : (
                        <div className="flex flex-col items-center justify-center py-8 opacity-40 grayscale italic">
                            Sin órdenes en este estado
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export const DashboardPage = () => {
    const [openStatuses, setOpenStatuses] = useState<Record<string, boolean>>({
        [OrderStatus.PENDING]: true,
        [OrderStatus.PRODUCTION]: true,
        [OrderStatus.REWORKS]: true,
    });

    const toggleStatus = (status: string) => {
        setOpenStatuses(prev => ({ ...prev, [status]: !prev[status] }));
    };

    return (
        <main className="min-h-screen bg-[#fcfcfd] pb-20">
            <div className="mx-auto max-w-[1600px] px-6 lg:px-12 py-10">

                {/* Top Header */}
                <header className="mb-12 flex flex-col md:flex-row items-start md:items-end justify-between gap-6">
                    <div className="space-y-1">
                        <h1 className="text-4xl font-black tracking-tight text-gray-900 lg:text-5xl">Panel de Control</h1>
                        <p className="text-lg font-medium text-gray-400">Gereciona y monitorea el flujo de producción de VisTracker</p>
                    </div>
                    <Link href="/ingreso" className="flex items-center gap-2 rounded-2xl bg-blue-600 px-8 py-4 font-black text-white shadow-lg shadow-blue-200 transition-all hover:bg-blue-700 hover:shadow-xl active:scale-95">
                        <Plus className="h-5 w-5 stroke-[3px]" />
                        Añadir Orden / Tarea
                    </Link>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

                    {/* Column 1: Active Orders */}
                    <section className="lg:col-span-8 flex flex-col gap-2">
                        <div className="flex items-center gap-3 mb-4 px-2">
                            <Layers className="h-6 w-6 text-blue-500 opacity-60" />
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Órdenes Activas</h2>
                        </div>
                        {(Object.values(OrderStatus).filter(s => s !== OrderStatus.DELIVERED) as OrderStatus[]).map(status => (
                            <StatusGroup
                                key={status}
                                status={status}
                                orders={MOCK_ORDERS.filter(o => o.status === status)}
                                isOpen={!!openStatuses[status]}
                                onToggle={() => toggleStatus(status)}
                            />
                        ))}
                    </section>

                    {/* Column 2: Tasks List */}
                    <aside className="lg:col-span-4 sticky top-28">
                        <div className="flex items-center gap-3 mb-6 px-2">
                            <ListTodo className="h-6 w-6 text-purple-500 opacity-60" />
                            <h2 className="text-2xl font-black text-gray-900 tracking-tight">Tareas Pendientes</h2>
                        </div>
                        <div className="flex flex-col gap-4 rounded-[2rem] border-2 border-dashed border-gray-100 p-6 bg-white/30">
                            {MOCK_TASKS.map(task => (
                                <div key={task.id} className="group flex items-center justify-between rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-all hover:shadow-md hover:ring-blue-200">
                                    <div className="flex flex-col gap-1 pr-4">
                                        <span className="text-xs font-bold uppercase tracking-wider text-purple-600">Tarea Directa</span>
                                        <span className="font-bold text-gray-800 line-clamp-2">{task.description}</span>
                                    </div>
                                    <div className="flex flex-col items-center justify-center min-w-[70px] rounded-xl bg-purple-50 p-2 text-purple-700 ring-1 ring-purple-100">
                                        <Timer className="h-4 w-4 mb-0.5" />
                                        <span className="text-xs font-black">{task.daysToDeliver} días</span>
                                    </div>
                                </div>
                            ))}

                            <Link href="/ingreso" className="flex items-center justify-center gap-2 rounded-2xl py-6 border-2 border-dashed border-gray-100 text-gray-400 font-bold hover:border-blue-200 hover:text-blue-500 hover:bg-blue-50/10 transition-all group">
                                <Plus className="h-5 w-5 transition-transform group-hover:rotate-90" />
                                Crear nueva tarea rápida
                            </Link>
                        </div>
                    </aside>

                </div>
            </div>
        </main>
    );
};
