
import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function GET() {
    try {
        const [branchesRes, workersRes, taskOwnersRes] = await Promise.all([
            supabase.from('Branch').select('name').order('name'),
            supabase.from('Worker').select('name').order('name'),
            supabase.from('TaskOwner').select('name').order('name')
        ]);

        if (branchesRes.error) throw branchesRes.error;
        if (workersRes.error) throw workersRes.error;
        if (taskOwnersRes.error) throw taskOwnersRes.error;

        return NextResponse.json({
            branches: (branchesRes.data || []).map(b => b.name),
            workers: (workersRes.data || []).map(w => w.name),
            taskOwners: (taskOwnersRes.data || []).map(t => t.name)
        }, {
            headers: {
                'Cache-Control': 'no-store, max-age=0',
            }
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

        // Sequential operations as simple replacement for Prisma transaction
        // Delete all first
        await Promise.all([
            supabase.from('Branch').delete().neq('id', '00000000-0000-0000-0000-000000000000'),
            supabase.from('Worker').delete().neq('id', '00000000-0000-0000-0000-000000000000'),
            supabase.from('TaskOwner').delete().neq('id', '00000000-0000-0000-0000-000000000000')
        ]);

        // Insert new ones
        const inserts = [];
        if (branches?.length) inserts.push(supabase.from('Branch').insert(branches.map((name: string) => ({ name }))));
        if (workers?.length) inserts.push(supabase.from('Worker').insert(workers.map((name: string) => ({ name }))));
        if (taskOwners?.length) inserts.push(supabase.from('TaskOwner').insert(taskOwners.map((name: string) => ({ name }))));

        await Promise.all(inserts);

        return NextResponse.json({ success: true });
    } catch (error: any) {
        console.error("Settings error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
