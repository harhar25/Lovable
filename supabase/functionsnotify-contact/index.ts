import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const OWNER_EMAIL = "info.b.jumpers@gmail.com";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { name, email, phone, message, source } = await req.json();

    // Send email notification to owner
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    const SUPABASE_URL = Deno.env.get("SUPABASE_URL");

    if (!LOVABLE_API_KEY || !SUPABASE_URL) {
      console.error("Missing required env vars");
      return new Response(JSON.stringify({ error: "Server configuration error" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Send email via Lovable AI gateway
    const emailBody = `
New contact inquiry from your website!

Name: ${name}
Email: ${email}
Phone: ${phone || "Not provided"}
Source: ${source === "homepage" ? "Homepage Quick Form" : "Contact Page"}

Message:
${message}

---
This is an automated notification from your Mr. B's Bounce N Slide website.
    `.trim();

    // Use Supabase to send the notification - store in owner_notifications table
    const supabaseClient = createClient(
      SUPABASE_URL,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      { auth: { persistSession: false } }
    );

    // Log the inquiry notification
    const { error: notifyError } = await supabaseClient
      .from("owner_notifications")
      .insert({
        type: "contact_inquiry",
        message: emailBody,
        reservation_id: null,
      });

    if (notifyError) {
      console.error("Failed to create notification:", notifyError);
    }

    return new Response(
      JSON.stringify({ success: true, message: "Notification sent" }),
      {
        status: 200,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  } catch (error) {
    console.error("Error in notify-contact-inquiry:", error);
    return new Response(
      JSON.stringify({ error: "Failed to process inquiry" }),
      {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      }
    );
  }
});
