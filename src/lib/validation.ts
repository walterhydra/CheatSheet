import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().trim().min(1, "Username is required."),
  password: z.string().min(1, "Password is required."),
});

export const subjectSchema = z.object({
  shortCode: z
    .string()
    .trim()
    .min(1, "Short code is required.")
    .max(16, "Short code must be 16 characters or fewer.")
    .regex(/^[A-Za-z0-9_-]+$/, "Short code can only contain letters, numbers, dashes, or underscores.")
    .transform((val) => val.toUpperCase()),
  name: z
    .string()
    .trim()
    .min(2, "Subject name must be at least 2 characters.")
    .max(120, "Subject name must be 120 characters or fewer."),
  description: z
    .string()
    .trim()
    .min(5, "Description must be at least 5 characters.")
    .max(500, "Description must be 500 characters or fewer."),
});

export const practicalSchema = z.object({
  subjectId: z.string().trim().min(1, "Subject is required."),
  number: z.coerce
    .number()
    .int("Practical number must be a whole number.")
    .min(1, "Practical number must be at least 1.")
    .max(999, "Practical number must be 999 or less."),
  title: z
    .string()
    .trim()
    .min(2, "Practical title or topic must be at least 2 characters.")
    .max(200, "Practical title or topic must be 200 characters or fewer."),
  language: z
    .string()
    .trim()
    .min(1, "Programming language is required.")
    .max(40, "Programming language must be 40 characters or fewer."),
  code: z
    .string()
    .refine((val) => val.trim().length > 0, "Programming code cannot be empty.")
    .refine((val) => val.length <= 100_000, "Code exceeds maximum length of 100,000 characters."),
});
