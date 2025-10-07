import { z } from "zod";

export const messageSchema = z.object({
  id: z.string(),
  username: z.string(),
  text: z.string(),
  timestamp: z.number(),
  replyTo: z.object({
    id: z.string(),
    username: z.string(),
    text: z.string(),
  }).optional(),
});

export const userSchema = z.object({
  id: z.string(),
  username: z.string(),
});

export type Message = z.infer<typeof messageSchema>;
export type ChatUser = z.infer<typeof userSchema>;
