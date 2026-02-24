import { NextResponse } from "next/server";
import { db } from "@/db";
import { tools } from "@/db/schema";
import { eq } from "drizzle-orm";

// GET /api/tools - Get all tools
export async function GET() {
  try {
    const allTools = await db
      .select()
      .from(tools)
      .where(eq(tools.isVisible, true))
      .orderBy(tools.order);
    
    return NextResponse.json(allTools);
  } catch (error) {
    console.error("Error fetching tools:", error);
    return NextResponse.json({ error: "Failed to fetch tools" }, { status: 500 });
  }
}

// POST /api/tools - Create new tool
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, icon, category, order, isVisible } = body;
    
    const created = await db
      .insert(tools)
      .values({
        name,
        icon,
        category,
        order: order || 0,
        isVisible: isVisible !== undefined ? isVisible : true,
      })
      .returning();
    
    return NextResponse.json(created[0]);
  } catch (error) {
    console.error("Error creating tool:", error);
    return NextResponse.json({ error: "Failed to create tool" }, { status: 500 });
  }
}

// PUT /api/tools - Update tool
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, name, icon, category, order, isVisible } = body;
    
    const updated = await db
      .update(tools)
      .set({
        name,
        icon,
        category,
        order,
        isVisible,
      })
      .where(eq(tools.id, id))
      .returning();
    
    return NextResponse.json(updated[0]);
  } catch (error) {
    console.error("Error updating tool:", error);
    return NextResponse.json({ error: "Failed to update tool" }, { status: 500 });
  }
}

// DELETE /api/tools - Delete tool
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get("id") || "0");
    
    await db.delete(tools).where(eq(tools.id, id));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting tool:", error);
    return NextResponse.json({ error: "Failed to delete tool" }, { status: 500 });
  }
}
