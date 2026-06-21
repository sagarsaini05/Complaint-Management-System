import { z } from "zod";

export const complaintSchema = z.object({
  title: z.string().min(5, "Title must be at least 5 characters"),
  category: z.enum(["Infrastructure", "Faculty", "Hostel", "Library", "Canteen", "Other"], {
    message: "Please select a valid category",
  }),
  description: z.string().min(20, "Description must be at least 20 characters"),
  priority: z.enum(["low", "medium", "high"], {
    message: "Please select a valid priority level",
  }),
});

export type ComplaintFormValues = z.infer<typeof complaintSchema>;
