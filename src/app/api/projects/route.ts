import { NextResponse } from "next/server";
import { db } from "@/db";
import { projects } from "@/db/schema";
import { eq } from "drizzle-orm";

// GET /api/projects - Get all projects
export async function GET() {
  try {
    const allProjects = await db
      .select()
      .from(projects)
      .where(eq(projects.isVisible, true))
      .orderBy(projects.order);
    
    return NextResponse.json(allProjects);
  } catch (error) {
    console.error("Error fetching projects:", error);
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
  }
}

// POST /api/projects - Create new project
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, description, category, imageUrl, projectUrl, tags, order, isVisible } = body;
    
    const created = await db
      .insert(projects)
      .values({
        title,
        description,
        category,
        imageUrl,
        projectUrl,
        tags,
        order: order || 0,
        isVisible: isVisible !== undefined ? isVisible : true,
      })
      .returning();
    
    return NextResponse.json(created[0]);
  } catch (error) {
    console.error("Error creating project:", error);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}

// PUT /api/projects - Update project
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, title, description, category, imageUrl, projectUrl, tags, order, isVisible } = body;
    
    const updated = await db
      .update(projects)
      .set({
        title,
        description,
        category,
        imageUrl,
        projectUrl,
        tags,
        order,
        isVisible,
      })
      .where(eq(projects.id, id))
      .returning();
    
    return NextResponse.json(updated[0]);
  } catch (error) {
    console.error("Error updating project:", error);
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }
}

// DELETE /api/projects - Delete project
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = parseInt(searchParams.get("id") || "0");
    
    await db.delete(projects).where(eq(projects.id, id));
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Error deleting project:", error);
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
