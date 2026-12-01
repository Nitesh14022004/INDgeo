import { z } from "zod";
import { serviceNames } from "@/data/services";

export const contactServices = [...serviceNames, "General Enquiry"] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  company: z.string().trim().max(120, "Company name is too long.").optional().default(""),
  email: z.string().trim().email("Please enter a valid email address.").max(254, "Email is too long."),
  phone: z.string().trim().max(40, "Phone number is too long.").optional().default(""),
  service: z.enum(contactServices, { error: "Please select a service." }),
  message: z.string().trim().min(10, "Please provide at least 10 characters.").max(3000, "Message is too long."),
  website: z.string().trim().max(0, "Invalid submission.").optional().default(""),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
export type ContactFormInput = z.input<typeof contactSchema>;
