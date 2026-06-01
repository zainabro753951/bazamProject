import { z } from 'zod'

export const loginSchema = z.object({
  emailOrPhone: z.string()
    .min(1, "Email or phone is required")
    .refine(val => /\S+@\S+\.\S+/.test(val) || /^\+92[0-9]{10}$/.test(val), 
      "Enter valid email or +92XXXXXXXXXX"),
  password: z.string().optional(),
  otp: z.string().optional()
}).refine(data => data.password || data.otp, {
  message: "Password or OTP required",
  path: ["password"]
})

export const signupSchema = z.object({
  fullName: z.string().min(3, "Name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(/^\+92[0-9]{10}$/, "Use format +92XXXXXXXXXX"),
  password: z.string().min(8, "Password must be 8+ characters")
    .regex(/[A-Z]/, "Must contain uppercase letter")
    .regex(/[0-9]/, "Must contain number"),
  confirmPassword: z.string(),
  terms: z.literal(true, { errorMap: () => ({ message: "You must accept terms" }) })
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
})

export const forgotPasswordSchema = z.object({
  email: z.string().min(1, "Email is required").email("Enter valid email")
})

export const resetPasswordSchema = z.object({
  password: z.string().min(8, "Min 8 characters")
    .regex(/[A-Z]/, "Need uppercase")
    .regex(/[0-9]/, "Need number"),
  confirmPassword: z.string()
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"]
})
