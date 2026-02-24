import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";

// Profile information (single row)
export const profile = sqliteTable("profile", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull().default("Alex Morgan"),
  title: text("title").notNull().default("Creative Web Designer"),
  bio: text("bio").notNull().default("I'm a passionate web designer with over 8 years of experience creating beautiful, functional websites."),
  email: text("email").notNull().default("hello@alexmorgan.design"),
  phone: text("phone").notNull().default("+1 (555) 123-4567"),
  location: text("location").notNull().default("San Francisco, CA"),
  availability: text("availability").notNull().default("Available for freelance"),
  resumeUrl: text("resume_url"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  updatedAt: integer("updated_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Social links (Follow Me section)
export const socialLinks = sqliteTable("social_links", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  platform: text("platform").notNull(), // e.g., "Dribbble", "Behance", "LinkedIn", "Twitter", "Instagram", "GitHub"
  url: text("url").notNull(),
  icon: text("icon").notNull(), // Icon name or SVG
  order: integer("order").notNull().default(0),
  isVisible: integer("is_visible", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Skills with categories
export const skills = sqliteTable("skills", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  category: text("category").notNull(), // e.g., "Design", "Development", "Tools"
  percentage: integer("percentage").notNull().default(80), // Progress bar percentage
  order: integer("order").notNull().default(0),
  isVisible: integer("is_visible", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Tools I work with
export const tools = sqliteTable("tools", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  name: text("name").notNull(),
  icon: text("icon").notNull(), // Icon name or SVG
  category: text("category"), // Optional category
  order: integer("order").notNull().default(0),
  isVisible: integer("is_visible", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Services offered
export const services = sqliteTable("services", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description").notNull(),
  icon: text("icon").notNull(),
  order: integer("order").notNull().default(0),
  isVisible: integer("is_visible", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Portfolio projects
export const projects = sqliteTable("projects", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // e.g., "Web Design", "UI/UX", "Branding", "Mobile"
  imageUrl: text("image_url"),
  projectUrl: text("project_url"), // Link to live project
  tags: text("tags"), // Comma-separated tags
  order: integer("order").notNull().default(0),
  isVisible: integer("is_visible", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Stats (Years Experience, Projects, Clients, Awards)
export const stats = sqliteTable("stats", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  label: text("label").notNull(), // e.g., "Years Experience", "Projects Completed"
  value: text("value").notNull(), // e.g., "8+", "150+"
  order: integer("order").notNull().default(0),
  isVisible: integer("is_visible", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Quick facts for About section
export const quickFacts = sqliteTable("quick_facts", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  label: text("label").notNull(), // e.g., "Location", "Experience", "Education"
  value: text("value").notNull(), // e.g., "San Francisco, CA", "8+ Years", "Stanford University"
  icon: text("icon").notNull(),
  order: integer("order").notNull().default(0),
  isVisible: integer("is_visible", { mode: "boolean" }).notNull().default(true),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});
