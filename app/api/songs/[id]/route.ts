import { NextResponse } from "next/server";
import { supabase } from "@/app/lib/supabaseClient";

export async function GET(
    request: Request,
    { params }: { params: { id: string } }
) {
    try {
        const { id } = params;

        if (!id) {
            return NextResponse.json({ error: "Song ID is required" }, { status: 400 });
        }

        const { data, error } = await supabase
            .from("songs")
            .select("*")
            .eq("id", id)
            .single();

        if (error) {
            console.error("❌ Supabase error:", error);
            return NextResponse.json({ error: error.message }, { status: 500 });
        }

        if (!data) {
            return NextResponse.json({ error: "Song not found" }, { status: 404 });
        }

        return NextResponse.json(data, { status: 200 });

    } catch (err) {
        console.error("💥 Unexpected error:", err);
        return NextResponse.json({ error: "Unexpected error occurred" }, { status: 500 });
    }
}
