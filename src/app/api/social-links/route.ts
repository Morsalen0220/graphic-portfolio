import { NextResponse } from "next/server";
import { db } from "@/db";
import { socialLinks } from "@/db/schema";
import { eq } from "drizzle-orm";

// GET /api/social-links - Get all social links
export async function GET() {
  try {
    const links = await db
      .select()
      .from(socialLinks)
      .where(eq(socialLinks.isVisible, true))
      .orderBy(socialLinks.order);
    
    return NextResponse.json(links);
  } catch (error) {
    console.error("Error fetching social links:", error);
    return NextResponse.json({ error: "Failed to fetch social links" }, { status: 500 });
  }
}

// POST /api/social-links - Create new social link
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { platform, url, icon, order, isVisible } = body;
    
    const created = await db
      .insert(socialLinks)
      .values({
        platform,
        url,
        icon,
        order: order || 0,
        isVisible: isVisible !== undefined ? isVisible : true,
      })
      .returning();
    
    return NextResponse.json(created[0]);
  } catch (error) {
    console.error("Error creating social link:", error);
    return NextResponse.json({ error: "Failed to create social link" }, { status: 500 });
  }
}

// PUT /api/social-links - Update social link
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, platform, url, icon, order, isVisible } = body;
    
    const updated = await db
      .update(socialLinks)
      .set({
        platform,
        url,
        icon,
        order,
        isVisible,
      })
      .where(eq(socialLinks.id, id))
      .returning();
    
    return NextResponse.json(updated[0]);
  } catch (error) {
    console.error("Error updating social link:", error);
    return NextResponse.json({ error: "Failed to update social link" }, { status: 500 });
  }
}

// DELETE /api/social-links - Delete social link
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get("id") || "0");
    
    await db.delete(socialLinks).where(eq(socialLinks.id, id));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting social link:", error);
    return NextResponse.json({ error: "Failed to delete social link" }, { status: 500 });
  }
}
