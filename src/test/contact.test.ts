import { beforeEach, describe, expect, it, vi } from "vitest";
import emailjs from "@emailjs/browser";
import { sendContact } from "@/lib/contact";

vi.mock("@emailjs/browser", () => ({ default: { send: vi.fn() } }));

const message = {
  name: "Test Visitor",
  email: "visitor@example.com",
  subject: "Portfolio inquiry",
  message: "I would like to discuss a software development opportunity.",
};

describe("EmailJS contact delivery", () => {
  beforeEach(() => vi.clearAllMocks());

  it("uses the supplied EmailJS service and template with sender details", async () => {
    vi.mocked(emailjs.send).mockResolvedValue({ status: 200, text: "OK" });
    await sendContact(message);
    expect(emailjs.send).toHaveBeenCalledWith(
      "service_4muu8xa",
      "template_m6ta90p",
      expect.objectContaining({
        ...message,
        from_name: "Test Visitor",
        from_email: "visitor@example.com",
        reply_to: "visitor@example.com",
        title: "Portfolio inquiry",
      }),
      { publicKey: "6kIrTe14M9s-nZIDa" },
    );
  });

  it("rejects invalid input without calling EmailJS", async () => {
    await expect(sendContact({ ...message, email: "invalid" })).rejects.toThrow();
    expect(emailjs.send).not.toHaveBeenCalled();
  });

  it("propagates delivery failures so the form cannot claim success", async () => {
    vi.mocked(emailjs.send).mockRejectedValue({ status: 400, text: "Service unavailable" });
    await expect(sendContact(message)).rejects.toEqual({
      status: 400,
      text: "Service unavailable",
    });
  });
});
