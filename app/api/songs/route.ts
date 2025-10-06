import { NextResponse } from "next/server";
import { supabaseServer } from "@/app/lib/supabaseServer";

export async function GET() {
    console.log("🟡 API HIT: /api/songs");

    try {
        const { data, error } = await supabaseServer.from("songs").select("*");

        if (error) {
            console.error("❌ Supabase error:", error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        console.log("✅ Songs fetched:", data?.length || 0);
        return NextResponse.json(data, { status: 200 });
    } catch (err: any) {
        console.error("💥 Unexpected error:", err);
        return NextResponse.json(
            { error: err.message || "Unexpected error occurred" },
            { status: 500 }
        );
    }
}
