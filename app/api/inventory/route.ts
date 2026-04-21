import { NextResponse } from "next/server";
import { getAll, insert } from "@/lib/store";

export async function GET() {
  return NextResponse.json(getAll());
}

export async function POST(req: Request) {
  const { name, quantity, price } = await req.json();

  if (!name || quantity == null || price == null) {
    return NextResponse.json({ error: "name, quantity, and price are required" }, { status: 400 });
  }

  const item = insert(name, Number(quantity), Number(price));
  return NextResponse.json(item, { status: 201 });
}
