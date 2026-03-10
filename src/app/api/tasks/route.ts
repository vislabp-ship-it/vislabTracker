
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { randomUUID } from "crypto";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const now = new Date();
        const task = await prisma.task.create({
            data: {
                id: randomUUID(),
                description: body.description,
                daysToDeliver: body.daysToDeliver,
                owner: body.owner,
                updatedAt: now,
            }
        });
        return NextResponse.json(task);
    } catch (error: any) {
        console.error("Task error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function GET() {
    try {
        const tasks = await prisma.task.findMany({
            orderBy: { createdAt: 'desc' }
        });
        return NextResponse.json(tasks);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
