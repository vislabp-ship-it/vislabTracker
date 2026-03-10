
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { randomUUID } from "crypto";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const now = new Date();
        const order = await prisma.order.create({
            data: {
                id: randomUUID(),
                orderNumber: body.orderNumber,
                branch: body.branch,
                invoice: body.invoice,
                startDate: new Date(body.startDate),
                status: body.status || "PENDIENTE",
                updatedAt: now,
            }
        });
        return NextResponse.json(order);
    } catch (error: any) {
        console.error("Order error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function GET() {
    try {
        const orders = await prisma.order.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(orders);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
