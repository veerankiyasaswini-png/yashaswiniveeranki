import emailjs from "@emailjs/browser";
import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Please enter your name.")
    .max(100, "Use 100 characters or fewer."),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  subject: z
    .string()
    .trim()
    .min(1, "Please enter a subject.")
    .max(150, "Use 150 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(1, "Please enter a message.")
    .max(5000, "Use 5,000 characters or fewer."),
});

export type ContactInput = z.infer<typeof contactSchema>;

// EmailJS public keys identify an account; they are intended for browser use.
const EMAILJS = {
  publicKey: "6kIrTe14M9s-nZIDa",
  serviceId: "service_4muu8xa",
  templateId: "template_m6ta90p",
};

export async function sendContact(input: ContactInput) {
  const data = contactSchema.parse(input);
  return emailjs.send(
    EMAILJS.serviceId,
    EMAILJS.templateId,
    {
      ...data,
      from_name: data.name,
      from_email: data.email,
      reply_to: data.email,
      title: data.subject,
      to_name: "Yashaswini Veeranki",
      to_email: "veerankiyashaswini@gmail.com",
    },
    { publicKey: EMAILJS.publicKey },
  );
}
