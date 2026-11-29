import { useRef, useState, type FormEvent } from "react";
import { Check, Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, sendContact, type ContactInput } from "@/lib/contact";

type FieldErrors = Partial<Record<keyof ContactInput, string>>;

export function ContactForm() {
  const pending = useRef(false);
  const [sending, setSending] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const result = contactSchema.safeParse(Object.fromEntries(new FormData(form)));
    setStatus("idle");
    if (!result.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (field === "name" || field === "email" || field === "subject" || field === "message") {
          nextErrors[field] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }
    setErrors({});
    pending.current = true;
    setSending(true);
    try {
      await sendContact(result.data);
      form.reset();
      setStatus("sent");
    } catch {
      // Never discard the visitor's message on a failed send.
      setStatus("error");
    } finally {
      pending.current = false;
      setSending(false);
    }
  }

  const inputClass = "h-11 bg-card text-card-foreground";

  return (
    <form onSubmit={handleSubmit} noValidate className="mt-8 border-t border-navy-border pt-7">
      <h3 className="mb-5 text-xl font-bold">Send a message</h3>
      <fieldset disabled={sending} className="grid min-w-0 gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid gap-2">
            <label htmlFor="contact-name" className="text-sm font-medium">
              Name
            </label>
            <Input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              className={inputClass}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p id="name-error" className="text-sm text-navy-foreground">
                {errors.name}
              </p>
            )}
          </div>
          <div className="grid gap-2">
            <label htmlFor="contact-email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={255}
              className={inputClass}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p id="email-error" className="text-sm text-navy-foreground">
                {errors.email}
              </p>
            )}
          </div>
        </div>
        <div className="grid gap-2">
          <label htmlFor="contact-subject" className="text-sm font-medium">
            Subject
          </label>
          <Input
            id="contact-subject"
            name="subject"
            required
            maxLength={150}
            className={inputClass}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? "subject-error" : undefined}
          />
          {errors.subject && (
            <p id="subject-error" className="text-sm text-navy-foreground">
              {errors.subject}
            </p>
          )}
        </div>
        <div className="grid gap-2">
          <label htmlFor="contact-message" className="text-sm font-medium">
            Message
          </label>
          <Textarea
            id="contact-message"
            name="message"
            required
            maxLength={5000}
            rows={5}
            className="resize-y bg-card text-card-foreground"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <p id="message-error" className="text-sm text-navy-foreground">
              {errors.message}
            </p>
          )}
        </div>
        <Button
          type="submit"
          variant="secondary"
          size="lg"
          className="w-full sm:w-fit"
          disabled={sending}
        >
          {sending ? (
            <Loader2 className="animate-spin motion-reduce:animate-none" aria-hidden="true" />
          ) : (
            <Send aria-hidden="true" />
          )}
          {sending ? "Sending…" : "Send message"}
        </Button>
      </fieldset>
      <div aria-live="polite" className="mt-3 text-sm">
        {status === "sent" && (
          <p role="status" className="flex items-center gap-2">
            <Check className="h-4 w-4" aria-hidden="true" />
            Message sent. Thank you for reaching out!
          </p>
        )}
        {status === "error" && (
          <p role="alert">Your message couldn’t be sent. Please try again or email me directly.</p>
        )}
      </div>
    </form>
  );
}
