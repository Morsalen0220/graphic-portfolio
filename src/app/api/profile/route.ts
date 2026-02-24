import { NextResponse } from "next/server";
import { db } from "@/db";
import { profile } from "@/db/schema";
import { eq } from "drizzle-orm";

// GET /api/profile - Get profile data
export async function GET() {
  try {
    const profileData = await db.select().from(profile);
    
    // Return first profile or default
    if (profileData.length > 0) {
      return NextResponse.json(profileData[0]);
    }
    
    // Return default profile if none exists
    return NextResponse.json({
      id: null,
      name: "Alex Morgan",
      title: "Creative Web Designer",
      bio: "I'm a passionate web designer with over 8 years of experience creating beautiful, functional websites that help businesses grow and succeed online.",
      email: "hello@alexmorgan.design",
      phone: "+1 (555) 123-4567",
      location: "San Francisco, CA",
      availability: "Available for freelance",
      resumeUrl: null,
    });
  } catch (error) {
    console.error("Error fetching profile:", error);
    return NextResponse.json({ error: "Failed to fetch profile" }, { status: 500 });
  }
}

// PUT /api/profile - Update profile data
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { name, title, bio, email, phone, location, availability, resumeUrl } = body;
    
    // Check if profile exists
    const existing = await db.select().from(profile);
    
    if (existing.length > 0) {
      // Update existing profile
      const updated = await db
        .update(profile)
        .set({
          name,
          title,
          bio,
          email,
          phone,
          location,
          availability,
          resumeUrl,
          updatedAt: new Date(),
        })
        .where(eq(profile.id, existing[0].id))
        .returning();
      
      return NextResponse.json(updated[0]);
    } else {
      // Create new profile
      const created = await db
        .insert(profile)
        .values({
          name,
          title,
          bio,
          email,
          phone,
          location,
          availability,
          resumeUrl,
        })
        .returning();
      
      return NextResponse.json(created[0]);
    }
  } catch (error) {
    console.error("Error updating profile:", error);
    return NextResponse.json({ error: "Failed to update profile" }, { status: 500 });
  }
}
