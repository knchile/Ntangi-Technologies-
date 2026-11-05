import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().min(6, "Enter a valid phone number.").optional().or(z.literal("")),
  reason: z.enum(["General enquiry", "Support", "Partnership", "Careers", "Other"]),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)."),
});

export type ContactInput = z.infer<typeof contactSchema>;

export const projectTypes = [
  "Website",
  "Web Application",
  "Mobile App",
  "Business Management System",
  "Digital Transformation",
  "Media / Streaming Platform",
  "Learning Platform",
  "FarmMap — GPS mapping, crop & mineral monitoring",
  "Not sure yet",
] as const;

// Non-monetary — we quote per project rather than publish prices, so this
// is a rough size signal for triage, not a price list.
export const budgetRanges = ["Small project", "Medium project", "Large project", "Not sure yet"] as const;

export const timelines = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "3+ months",
  "Just exploring",
] as const;

// FarmMap-specific — only relevant when the enquiry is about FarmMap, so
// these stay optional on the shared form rather than forcing every visitor
// through farm-specific questions.
export const farmmapServices = [
  "Farm Boundary Mapping",
  "Crop Health Monitoring",
  "Mineral Exploration Remote Sensing",
  "Title Assist",
  "Group / Cooperative Mapping",
  "Other",
] as const;

export const projectSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  company: z.string().trim().min(2, "Enter your company or organisation name."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().min(6, "Enter a valid phone number."),
  need: z.enum(projectTypes, { message: "Select what you need." }),
  description: z.string().trim().min(20, "Give us a bit more detail (at least 20 characters)."),
  budget: z.enum(budgetRanges, { message: "Select a project size." }),
  timeline: z.enum(timelines, { message: "Select a timeline." }),
  // FarmMap fields — optional so the form still works for non-FarmMap leads.
  service: z.enum(farmmapServices).optional().or(z.literal("")),
  location: z.string().trim().max(120).optional().or(z.literal("")),
  farmSize: z.string().trim().max(60).optional().or(z.literal("")),
});

export type ProjectInput = z.infer<typeof projectSchema>;
