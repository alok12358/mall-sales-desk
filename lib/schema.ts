import { z } from 'zod';

export const inquirySchema = z.object({
    name: z.string().min(1, 'Name is required'),
    email: z.string().email('Invalid email format'),
    company: z.string().optional(),
    interest: z.string(),
    message: z.string().optional()
});

export type Inquiry = z.infer<typeof inquirySchema>;
