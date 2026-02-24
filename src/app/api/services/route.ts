import { NextResponse } from "next/server";
import { db } from "@/db";
import { services } from "@/db/schema";
import { eq } from "drizzle-orm";

// GET /api/services - Get all services
export async function GET() {
  try {
    const allServices = await db
      .select()
      .from(services)
      .where(eq(services.isVisible, true))
      .orderBy(services.order);
    
    return NextResponse.json(allServices);
  } catch (error) {
    console.error("Error fetching services:", error);
    return NextResponse.json({ error: "Failed to fetch services" }, { status: 500 });
  }
}

// POST /api/services - Create new service
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, icon, order, isVisible } = body;
    
    const created = await db
      .insert(services)
      .values({
        title,
        description,
        icon,
        order: order || 0,
        isVisible: isVisible !== undefined ? isVisible : true,
      })
      .returning();
    
    return NextResponse.json(created[0]);
  } catch (error) {
    console.error("Error creating service:", error);
    return NextResponse.json({ error: "Failed to create service" }, { status: 500 });
  }
}

// PUT /api/services - Update service
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, title, description, icon, order, isVisible } = body;
    
    const updated = await db
      .update(services)
      .set({
        title,
        description,
        icon,
        order,
        isVisible,
      })
      .where(eq(services.id, id))
      .returning();
    
    return NextResponse.json(updated[0]);
  } catch (error) {
    console.error("Error updating service:", error);
    return NextResponse.json({ error: "Failed to update service" }, { status: 500 });
  }
}

// DELETE /api/services - Delete service
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get("id") || "0");
    
    await db.delete(services).where(eq(services.id, id));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting service:", error);
    return NextResponse.json({ error: "Failed to delete service" }, { status: 500 });
  }
}
