import { NextResponse } from 'next/server';
import { redis } from '@/lib/redis';
import { getServerSession } from "next-auth/next";

export async function GET() {
  const session = await getServerSession();
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized. Please log in with Google." }, { status: 401 });

  try {
    const progress = await redis.get(`progress:${session.user.email}`);
    return NextResponse.json({ progress: progress ? JSON.parse(progress) : { solved: [], streak: 0 } });
  } catch (e) {
    return NextResponse.json({ error: "Redis backend connection failed." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  const session = await getServerSession();
  if (!session?.user?.email) return NextResponse.json({ error: "Unauthorized. Please log in with Google." }, { status: 401 });

  try {
    const data = await req.json();
    await redis.set(`progress:${session.user.email}`, JSON.stringify(data));
    return NextResponse.json({ success: true });
  } catch (e) {
    return NextResponse.json({ error: "Redis backend connection failed." }, { status: 500 });
  }
}
