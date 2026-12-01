import { Resend } from "resend";
import type { ContactFormValues } from "@/lib/validations/contact";

export async function sendContactEmail(submission: ContactFormValues) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !to || !from) {
    throw new Error("Resend server configuration is missing.");
  }

  const resend = new Resend(apiKey);
  const submittedAt = new Date().toISOString();
  const { error } = await resend.emails.send({
    from,
    to,
    replyTo: submission.email,
    subject: `New Website Enquiry — ${submission.service}`,
    text: [
      "New INDGEOX Website Enquiry",
      "",
      `Name: ${submission.name}`,
      `Company: ${submission.company || "Not provided"}`,
      `Email: ${submission.email}`,
      `Phone: ${submission.phone || "Not provided"}`,
      `Service: ${submission.service}`,
      `Message: ${submission.message}`,
      `Submission time: ${submittedAt}`,
    ].join("\n"),
  });

  if (error) {
    throw new Error("Resend delivery failed.");
  }
}
