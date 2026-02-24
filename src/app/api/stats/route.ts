import { NextResponse } from "next/server";
import { db } from "@/db";
import { stats } from "@/db/schema";
import { eq } from "drizzle-orm";

// GET /api/stats - Get all stats
export async function GET() {
  try {
    const allStats = await db
      .select()
      .from(stats)
      .where(eq(stats.isVisible, true))
      .orderBy(stats.order);
    
    return NextResponse.json(allStats);
  } catch (error) {
    console.error("Error fetching stats:", error);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}

// POST /api/stats - Create new stat
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { label, value, order, isVisible } = body;
    
    const created = await db
      .insert(stats)
      .values({
        label,
        value,
        order: order || 0,
        isVisible: isVisible !== undefined ? isVisible : true,
      })
      .returning();
    
    return NextResponse.json(created[0]);
  } catch (error) {
    console.error("Error creating stat:", error);
    return NextResponse.json({ error: "Failed to create stat" }, { status: 500 });
  }
}

// PUT /api/stats - Update stat
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, label, value, order, isVisible } = body;
    
    const updated = await db
      .update(stats)
      .set({
        label,
        value,
        order,
        isVisible,
      })
      .where(eq(stats.id, id))
      .returning();
    
    return NextResponse.json(updated[0]);
  } catch (error) {
    console.error("Error updating stat:", error);
    return NextResponse.json({ error: "Failed to update stat" }, { status: 500 });
  }
}

// DELETE /api/stats - Delete stat
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get("id") || "0");
    
    await db.delete(stats).where(eq(stats.id, id));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting stat:", error);
    return NextResponse.json({ error: "Failed to delete stat" }, { status: 500 });
  }
}
