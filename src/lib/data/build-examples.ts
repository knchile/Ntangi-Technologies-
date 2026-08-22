export type BuildExample = {
  title: string;
  description: string;
  category: "Web" | "Mobile" | "Systems" | "Media" | "Learning";
};

export const buildExamples: BuildExample[] = [
  { title: "Business websites", description: "A credible online home for your company that generates enquiries.", category: "Web" },
  { title: "E-commerce platforms", description: "Sell products online with a checkout customers actually trust.", category: "Web" },
  { title: "Booking platforms", description: "Let customers book rooms, tables, appointments or services themselves.", category: "Web" },
  { title: "Customer portals", description: "A self-service space for customers to manage their account.", category: "Web" },
  { title: "Mobile apps", description: "Android and iOS apps for customers, staff or field teams.", category: "Mobile" },
  { title: "Hotel management systems", description: "Rooms, bookings, billing and front-desk operations in one place.", category: "Systems" },
  { title: "Payroll systems", description: "Payslips, deductions and staff records handled accurately.", category: "Systems" },
  { title: "Loan management platforms", description: "Applications, approvals and repayments tracked end to end.", category: "Systems" },
  { title: "Internal business dashboards", description: "One view of what's happening across your operation.", category: "Systems" },
  { title: "Custom SaaS platforms", description: "A multi-user platform built around your specific business model.", category: "Systems" },
  { title: "Media & streaming platforms", description: "Online radio, station apps and content publishing tools.", category: "Media" },
  { title: "Learning platforms", description: "Courses, learner progress and certification, delivered online.", category: "Learning" },
];
