
import { prisma } from "@/lib/db";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]/route";

export async function GET() {
    try {
        const branches = await prisma.branch.findMany({ orderBy: { name: 'asc' } });
        const workers = await prisma.worker.findMany({ orderBy: { name: 'asc' } });
        const taskOwners = await prisma.taskOwner.findMany({ orderBy: { name: 'asc' } });

        return NextResponse.json({
            branches: branches.map((b: { name: string }) => b.name),
            workers: workers.map((w: { name: string }) => w.name),
            taskOwners: taskOwners.map((t: { name: string }) => t.name)
        });
    } catch (error) {
        return NextResponse.json({ error: "Error fetching settings" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const session = await getServerSession(authOptions);
        if (!session || session.user?.email !== 'admin@vistracker.com') {
            return new NextResponse("Unauthorized", { status: 401 });
        }

        const { branches, workers, taskOwners } = await req.json();

        // Use a transaction to ensure atomic updates
        await prisma.$transaction(async (tx: any) => {
            // Delete existing
            await tx.branch.deleteMany();
            await tx.worker.deleteMany();
            await tx.taskOwner.deleteMany();

            // Insert new ones if they exist
            if (branches && branches.length > 0) {
                await tx.branch.createMany({
                    data: branches.map((name: string) => ({ name })),
                });
            }
            if (workers && workers.length > 0) {
                await tx.worker.createMany({
                    data: workers.map((name: string) => ({ name })),
                });
            }
            if (taskOwners && taskOwners.length > 0) {
                await tx.taskOwner.createMany({
                    data: taskOwners.map((name: string) => ({ name })),
                });
            }
        });

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error("Settings error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
