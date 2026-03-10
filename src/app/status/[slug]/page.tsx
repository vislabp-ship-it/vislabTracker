
import { StatusPageFeature } from "@/features/status/StatusPageFeature";
import { OrderStatus } from "@/constants/status";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const status = Object.values(OrderStatus).find(
        (s) => s.toLowerCase() === slug.toLowerCase()
    );

    if (!status) {
        return notFound();
    }

    // Fetch orders by status
    const dbOrders = await prisma.order.findMany({
        where: { status },
        orderBy: { createdAt: 'desc' },
    });

    // Parse dates to strings to pass to client component safely
    const serializedOrders = dbOrders.map(o => ({
        ...o,
        startDate: o.startDate.toISOString(),
        deliveredAt: o.deliveredAt?.toISOString(),
        createdAt: o.createdAt.toISOString(),
        updatedAt: o.updatedAt.toISOString(),
    }));

    return <StatusPageFeature status={status} initialOrders={serializedOrders as any} />;
}
