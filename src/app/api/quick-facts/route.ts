import { NextResponse } from "next/server";
import { db } from "@/db";
import { quickFacts } from "@/db/schema";
import { eq } from "drizzle-orm";

// GET /api/quick-facts - Get all quick facts
export async function GET() {
  try {
    const facts = await db
      .select()
      .from(quickFacts)
      .where(eq(quickFacts.isVisible, true))
      .orderBy(quickFacts.order);
    
    return NextResponse.json(facts);
  } catch (error) {
    console.error("Error fetching quick facts:", error);
    return NextResponse.json({ error: "Failed to fetch quick facts" }, { status: 500 });
  }
}

// POST /api/quick-facts - Create new quick fact
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { label, value, icon, order, isVisible } = body;
    
    const created = await db
      .insert(quickFacts)
      .values({
        label,
        value,
        icon,
        order: order || 0,
        isVisible: isVisible !== undefined ? isVisible : true,
      })
      .returning();
    
    return NextResponse.json(created[0]);
  } catch (error) {
    console.error("Error creating quick fact:", error);
    return NextResponse.json({ error: "Failed to create quick fact" }, { status: 500 });
  }
}

// PUT /api/quick-facts - Update quick fact
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, label, value, icon, order, isVisible } = body;
    
    const updated = await db
      .update(quickFacts)
      .set({
        label,
        value,
        icon,
        order,
        isVisible,
      })
      .where(eq(quickFacts.id, id))
      .returning();
    
    return NextResponse.json(updated[0]);
  } catch (error) {
    console.error("Error updating quick fact:", error);
    return NextResponse.json({ error: "Failed to update quick fact" }, { status: 500 });
  }
}

// DELETE /api/quick-facts - Delete quick fact
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get("id") || "0");
    
    await db.delete(quickFacts).where(eq(quickFacts.id, id));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting quick fact:", error);
    return NextResponse.json({ error: "Failed to delete quick fact" }, { status: 500 });
  }
}
