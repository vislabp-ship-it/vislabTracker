
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const task = await prisma.task.create({
            data: {
                description: body.description,
                daysToDeliver: body.daysToDeliver,
                owner: body.owner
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
