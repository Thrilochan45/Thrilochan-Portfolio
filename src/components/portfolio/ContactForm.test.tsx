import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import emailjs from "@emailjs/browser";
import { ContactForm } from "./ContactForm";

vi.mock("@emailjs/browser", () => ({ default: { send: vi.fn() } }));
const send = vi.mocked(emailjs.send);
const input = { name: "Portfolio Visitor", email: "visitor@example.com", subject: "Internship opportunity", message: "I would like to discuss an internship opportunity." };
function fillForm() {
  for (const [label, value] of Object.entries(input)) {
    fireEvent.change(screen.getByRole("textbox", { name: new RegExp(`^${label}$`, "i") }), { target: { value } });
  }
}
function submit() { fireEvent.click(screen.getByRole("button", { name: "Send Message" })); }

beforeEach(() => { send.mockReset(); });
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("Contact delivery", () => {
  it("does not send invalid entries", () => {
    render(<ContactForm />);
    submit();
    expect(send).not.toHaveBeenCalled();
    expect(screen.getByRole("textbox", { name: "Name" })).toHaveValue("");
  });

  it("sends the visitor and recipient fields using the configured EmailJS identifiers", async () => {
    send.mockResolvedValue({ status: 200, text: "OK" });
    render(<ContactForm />);
    fillForm(); submit();
    await waitFor(() => expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue(""));
    expect(send).toHaveBeenCalledExactlyOnceWith("service_qzxdakd", "template_d0y4mv7", {
      from_name: input.name, name: input.name, from_email: input.email, email: input.email,
      reply_to: input.email, subject: input.subject, title: input.subject, message: input.message,
      to_email: "thrilochankintali205@gmail.com",
    }, { publicKey: "yj504Tebmd5T9ugvF" });
  });

  it("preserves the visitor's message after failure and allows retry", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    send.mockRejectedValueOnce(new Error("Delivery failed"));
    send.mockResolvedValueOnce({ status: 200, text: "OK" });
    render(<ContactForm />);
    fillForm(); submit();
    await waitFor(() => expect(screen.getByRole("button", { name: "Send Message" })).toBeEnabled());
    expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue(input.message);
    submit();
    await waitFor(() => expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue(""));
    expect(send).toHaveBeenCalledTimes(2);
  });

  it("does not send duplicate requests while delivery is pending", async () => {
    let finish: ((response: { status: number; text: string }) => void) | undefined;
    send.mockImplementation(() => new Promise((resolve) => { finish = resolve; }));
    const { container } = render(<ContactForm />);
    fillForm(); submit();
    const form = container.querySelector("form");
    if (!form) throw new Error("Missing contact form");
    fireEvent.submit(form);
    expect(send).toHaveBeenCalledTimes(1);
    finish?.({ status: 200, text: "OK" });
    await waitFor(() => expect(screen.getByRole("textbox", { name: "Message" })).toHaveValue(""));
  });
});