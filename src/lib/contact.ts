import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100, "Name is too long"),
  email: z.string().trim().max(254, "Email is too long").email("Please enter a valid email"),
  subject: z.string().trim().min(2, "Please add a subject").max(150, "Subject is too long"),
  message: z.string().trim().min(10, "Message should be at least 10 characters").max(3000, "Message is too long"),
});
export type ContactInput = z.infer<typeof contactSchema>;
