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
  "GPS Farm Mapping",
  "Title Deed Assistance",
  "Satellite / Remote Sensing",
  "Environmental Assessment (ESPB / ESIS)",
  "Water & Air Quality Monitoring",
  "Waste Management & Remediation",
  "Event Ticketing",
  "Not sure yet",
] as const;

export const budgetRanges = [
  "Under K20,000",
  "K20,000 – K50,000",
  "K50,000 – K150,000",
  "K150,000+",
  "Not sure yet",
] as const;

export const timelines = [
  "As soon as possible",
  "Within 1 month",
  "1–3 months",
  "3+ months",
  "Just exploring",
] as const;

export const projectSchema = z.object({
  name: z.string().trim().min(2, "Enter your full name."),
  company: z.string().trim().min(2, "Enter your company or organisation name."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().min(6, "Enter a valid phone number."),
  need: z.enum(projectTypes, { message: "Select what you need." }),
  description: z.string().trim().min(20, "Give us a bit more detail (at least 20 characters)."),
  budget: z.enum(budgetRanges, { message: "Select a budget range." }),
  timeline: z.enum(timelines, { message: "Select a timeline." }),
});

export type ProjectInput = z.infer<typeof projectSchema>;
