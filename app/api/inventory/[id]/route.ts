import { NextResponse } from "next/server";
import { remove } from "@/lib/store";

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  remove(Number(params.id));
  return new NextResponse(null, { status: 204 });
}
