import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        const locations = await prisma.location.findMany()

        return NextResponse.json(locations)
    } catch (error) {
        console.error("Error fetching locations:", error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}