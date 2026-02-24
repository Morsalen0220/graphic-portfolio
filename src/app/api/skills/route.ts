import { NextResponse } from "next/server";
import { db } from "@/db";
import { skills } from "@/db/schema";
import { eq } from "drizzle-orm";

// GET /api/skills - Get all skills
export async function GET() {
  try {
    const allSkills = await db
      .select()
      .from(skills)
      .where(eq(skills.isVisible, true))
      .orderBy(skills.order);
    
    return NextResponse.json(allSkills);
  } catch (error) {
    console.error("Error fetching skills:", error);
    return NextResponse.json({ error: "Failed to fetch skills" }, { status: 500 });
  }
}

// POST /api/skills - Create new skill
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, category, percentage, order, isVisible } = body;
    
    const created = await db
      .insert(skills)
      .values({
        name,
        category,
        percentage: percentage || 80,
        order: order || 0,
        isVisible: isVisible !== undefined ? isVisible : true,
      })
      .returning();
    
    return NextResponse.json(created[0]);
  } catch (error) {
    console.error("Error creating skill:", error);
    return NextResponse.json({ error: "Failed to create skill" }, { status: 500 });
  }
}

// PUT /api/skills - Update skill
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, name, category, percentage, order, isVisible } = body;
    
    const updated = await db
      .update(skills)
      .set({
        name,
        category,
        percentage,
        order,
        isVisible,
      })
      .where(eq(skills.id, id))
      .returning();
    
    return NextResponse.json(updated[0]);
  } catch (error) {
    console.error("Error updating skill:", error);
    return NextResponse.json({ error: "Failed to update skill" }, { status: 500 });
  }
}

// DELETE /api/skills - Delete skill
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get("id") || "0");
    
    await db.delete(skills).where(eq(skills.id, id));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting skill:", error);
    return NextResponse.json({ error: "Failed to delete skill" }, { status: 500 });
  }
}
