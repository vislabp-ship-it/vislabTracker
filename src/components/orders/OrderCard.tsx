
'use client';

import React, { useState } from 'react';
import { Order } from '@/types/order';
import { cn } from '@/lib/utils';
import { Save, Calendar, Landmark, ReceiptText, MessageSquare } from 'lucide-react';
import { format } from 'date-fns';

interface OrderCardProps {
    order: Order;
    onUpdateObservations?: (id: string, obs: string) => Promise<void>;
}

export const OrderCard = ({ order, onUpdateObservations }: OrderCardProps) => {
    const [observations, setObservations] = useState(order.observations || '');
    const [isSaving, setIsSaving] = useState(false);

    // Simple day calculation for urgency
    const getDaysRemaining = () => {
        const start = new Date(order.startDate);
        const now = new Date();
        // Assuming delivery goal is X days from start? 
        // User says "dias para la entrega" is showing on the card.
        // Let's assume the order data has a calculated "daysRemaining" or I should calculate it.
        // Given the prompt: "cada orden va a mostrar solamente el numero de orden y los dias restantes para la entrega"
        // I'll assume standard 5 day delivery for demo, but I'll add 'daysRemaining' to the type later.
        const diff = Math.ceil((new Date().getTime() - start.getTime()) / (1000 * 3600 * 24));
        return 3 - diff; // Mock logic: goal within 3 days
    };

    const daysRemaining = getDaysRemaining();

    const getUrgencyColor = (days: number) => {
        if (days === 0) return 'bg-red-500 text-white border-red-600 shadow-md shadow-red-200';
        if (days === 1) return 'bg-amber-400 text-amber-950 border-amber-500 shadow-md shadow-amber-100';
        if (days === 2) return 'bg-blue-500 text-white border-blue-600 shadow-md shadow-blue-100';
        return 'bg-white text-gray-900 border-gray-200';
    };

    const handleSave = async () => {
        if (!onUpdateObservations) return;
        setIsSaving(true);
        await onUpdateObservations(order.id, observations);
        setIsSaving(false);
    };

    return (
        <div className={cn(
            "group relative overflow-hidden rounded-2xl border bg-white p-5 transition-all duration-300 hover:shadow-xl hover:-translate-y-1",
            daysRemaining <= 2 ? getUrgencyColor(daysRemaining).split(' ').slice(0, 3).join(' ') : "border-gray-100 shadow-sm"
        )}>
            <div className="flex flex-col gap-4">
                {/* Header: Order Number & Days */}
                <div className="flex items-start justify-between">
                    <div className="flex flex-col">
                        <span className={cn(
                            "text-xs font-bold uppercase tracking-wider",
                            daysRemaining <= 2 ? "opacity-70" : "text-gray-400"
                        )}>Orden</span>
                        <span className="text-2xl font-black tracking-tight">#{order.orderNumber}</span>
                    </div>

                    <div className={cn(
                        "flex h-12 w-12 items-center justify-center rounded-xl font-black text-xl border-2",
                        getUrgencyColor(daysRemaining)
                    )}>
                        {daysRemaining}d
                    </div>
                </div>

                {/* Body Info */}
                <div className="grid grid-cols-2 gap-3 mt-1">
                    <div className="flex items-center gap-2 text-sm">
                        <Landmark className="h-4 w-4 opacity-60" />
                        <span className="font-medium truncate">{order.branch}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <ReceiptText className="h-4 w-4 opacity-60" />
                        <span className="font-medium truncate">{order.invoice}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm col-span-2">
                        <Calendar className="h-4 w-4 opacity-60" />
                        <span className="font-medium">{format(new Date(order.startDate), 'dd/MM/yyyy')}</span>
                    </div>
                </div>

                {/* Observations */}
                <div className="mt-2 space-y-2">
                    <div className="flex items-center gap-2 text-sm font-semibold opacity-70">
                        <MessageSquare className="h-4 w-4" />
                        <span>Observaciones</span>
                    </div>
                    <textarea
                        value={observations}
                        onChange={(e) => setObservations(e.target.value)}
                        className={cn(
                            "w-full min-h-[80px] rounded-xl border-0 p-3 text-sm focus:ring-2 transition-all resize-none",
                            daysRemaining <= 2
                                ? "bg-black/10 placeholder:text-white/60 focus:ring-white/20 text-white"
                                : "bg-gray-50 placeholder:text-gray-400 focus:ring-blue-100 text-gray-700"
                        )}
                        placeholder="Añadir notas..."
                    />
                    <button
                        onClick={handleSave}
                        disabled={isSaving}
                        className={cn(
                            "w-full flex items-center justify-center gap-2 h-10 rounded-xl text-sm font-bold transition-all disabled:opacity-50",
                            daysRemaining <= 2
                                ? "bg-white text-gray-900 hover:bg-white/90"
                                : "bg-gray-900 text-white hover:bg-gray-800"
                        )}
                    >
                        <Save className="h-4 w-4" />
                        {isSaving ? "Guardando..." : "Guardar Observaciones"}
                    </button>
                </div>
            </div>
        </div>
    );
};
