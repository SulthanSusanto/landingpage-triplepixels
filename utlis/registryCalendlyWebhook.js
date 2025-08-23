const CALENDLY_API_KEY = process.env.CALENDLY_API_KEY;
const NEXT_SERVER = process.env.NEXT_SERVER;
const WEBHOOK_URL = `${NEXT_SERVER}api/webhooks/calendly`;
console.log(WEBHOOK_URL);

export async function registryCalendlyWebhook() {
  try {
    // Step 1: Ambil user info
    const meRes = await fetch("https://api.calendly.com/users/me", {
      headers: {
        Authorization: `Bearer ${CALENDLY_API_KEY}`,
      },
    });
    const meData = await meRes.json();
    const organization = meData?.resource?.current_organization;
    console.log("✅ Organization:", organization);

    // Step 2: Register webhook
    const webhookRes = await fetch(
      "https://api.calendly.com/webhook_subscriptions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${CALENDLY_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: WEBHOOK_URL,
          events: ["invitee.created", "invitee.canceled"],
          organization,
          scope: "organization",
        }),
      }
    );

    const result = await webhookRes.json();
    return result;
  } catch (err) {
    console.error("❌ Error registering webhook:", err);
  }
}
