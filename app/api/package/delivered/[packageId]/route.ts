import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

type Props = Promise<{ packageId: string }>;

export async function PUT(
    request: Request,
    { params }: { params: Props }
) {
    const { packageId } = await params;

    try {
        const pkg = await prisma.package.findUnique({
        where: { id: packageId },
        select: { statusId: true },
    });

    if (!pkg) throw new Error("Package not found");

    await prisma.packageStatus.update({
        where: { id: pkg.statusId },
        data: {
        arrived: true,
        transit: false,
        canceled: false,
        },
    });

        return NextResponse.json({ status: 201 });
    } catch (error) {
        console.error("Error editing package:", error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
