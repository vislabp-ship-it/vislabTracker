
import { supabase } from "@/lib/supabase";
import { NextResponse } from "next/server";
import { randomUUID } from "crypto";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const now = new Date().toISOString();

        const { data, error } = await supabase
            .from('Order')
            .insert([{
                id: randomUUID(),
                orderNumber: body.orderNumber,
                branch: body.branch,
                invoice: body.invoice,
                startDate: new Date(body.startDate).toISOString(),
                status: body.status || "PENDIENTE",
                updatedAt: now,
                createdAt: now
            }])
            .select()
            .single();

        if (error) throw error;
        return NextResponse.json(data);
    } catch (error: any) {
        console.error("Order error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}

export async function GET() {
    try {
        const { data, error } = await supabase
            .from('Order')
            .select('*')
            .order('createdAt', { ascending: false });

        if (error) throw error;
        return NextResponse.json(data);
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
