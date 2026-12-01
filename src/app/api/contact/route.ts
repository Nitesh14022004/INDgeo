import { NextResponse } from "next/server";
import { sendContactEmail } from "@/lib/email/sendContactEmail";
import { getSupabaseServerClient } from "@/lib/supabase/server";
import { contactSchema } from "@/lib/validations/contact";

export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Please submit valid form data." },
      { status: 400 },
    );
  }

  if (
    typeof body === "object" &&
    body !== null &&
    "website" in body &&
    typeof body.website === "string" &&
    body.website.trim()
  ) {
    return NextResponse.json({ success: true, message: "Enquiry received." });
  }

  const result = contactSchema.safeParse(body);

  if (!result.success) {
    return NextResponse.json(
      {
        success: false,
        message: "Please correct the highlighted fields.",
        errors: result.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  const submission = result.data;

  let supabase;
  try {
    supabase = getSupabaseServerClient();
  } catch {
    console.error("Contact submission unavailable: Supabase is not configured.");
    return NextResponse.json(
      { success: false, message: "We couldn't submit your enquiry right now. Please try again." },
      { status: 503 },
    );
  }

  const { error: insertError } = await supabase.from("contact_submissions").insert({
    name: submission.name,
    company: submission.company || null,
    email: submission.email,
    phone: submission.phone || null,
    service: submission.service,
    message: submission.message,
    status: "new",
  });

  if (insertError) {
    console.error("Contact submission database insert failed.");
    return NextResponse.json(
      { success: false, message: "We couldn't submit your enquiry right now. Please try again." },
      { status: 503 },
    );
  }

  try {
    await sendContactEmail(submission);
  } catch {
    console.error("Contact submission stored, but email notification failed.");
    return NextResponse.json({
      success: true,
      message: "Your enquiry was received. We'll get back to you soon.",
      notificationSent: false,
    });
  }

  return NextResponse.json({
    success: true,
    message: "Your enquiry has been submitted successfully. We'll get back to you soon.",
    notificationSent: true,
  });
}
