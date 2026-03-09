
import { StatusPageFeature } from "@/features/status/StatusPageFeature";
import { OrderStatus } from "@/constants/status";
import { notFound } from "next/navigation";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;

    const status = Object.values(OrderStatus).find(
        (s) => s.toLowerCase() === slug.toLowerCase()
    );

    if (!status) {
        return notFound();
    }

    // Mock fetching orders by status
    const orders = [];

    return <StatusPageFeature status={status} orders={orders as any} />;
}
