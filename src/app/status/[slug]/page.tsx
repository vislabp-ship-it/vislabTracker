
import { StatusPageFeature } from "@/features/status/StatusPageFeature";
import { OrderStatus } from "@/constants/status";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const status = Object.values(OrderStatus).find(
        (s) => s.toLowerCase() === slug.toLowerCase()
    );

    if (!status) {
        return notFound();
    }

    // Fetch orders by status
    const { data: dbOrders, error } = await supabase
        .from('Order')
        .select('*')
        .eq('status', status)
        .order('createdAt', { ascending: false });

    if (error) {
        console.error("Error fetching orders:", error);
    }

    return <StatusPageFeature status={status} initialOrders={(dbOrders || []) as any} />;
}
