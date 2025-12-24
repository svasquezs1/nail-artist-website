import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Ingresa tu nombre"),
  email: z.string().email("Email inválido"),
  phone: z.string().min(7, "Teléfono inválido"),
  message: z.string().min(10, "Cuéntame un poco más (mínimo 10 caracteres)"),
});

export const portfolioSchema = z.object({
  title: z.string().min(3, "Título muy corto"),
  imageUrl: z.string().url("Debe ser una URL válida"),
  description: z.string().min(10, "Descripción muy corta"),
  technique: z.string().min(1, "Selecciona técnica"),
  style: z.string().min(1, "Selecciona estilo"),
  duration: z.number().min(1, "Duración inválida").optional(),
  durationUnit: z.string().optional(),
});

export const serviceSchema = z.object({
  name: z.string().min(3, "Nombre muy corto"),
  description: z.string().min(10, "Descripción muy corta"),
  price: z.number().min(1, "Precio inválido"),
  duration: z.number().min(1, "Duración inválida"),
  durationUnit: z.string().min(1, "Unidad requerida"),
  category: z.string().min(1, "Categoría requerida"),
  isActive: z.boolean().optional(),
});


export const faqSchema = z.object({
  question: z.string().min(5, "Pregunta muy corta"),
  answer: z.string().min(10, "Respuesta muy corta"),
});
