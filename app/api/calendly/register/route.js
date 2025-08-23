import { registryCalendlyWebhook } from "@/utlis/registryCalendlyWebhook";

export async function GET() {
  try {
    const res = await registryCalendlyWebhook();
    return Response.json(res);
  } catch (error) {
    console.error("❌ Error registering webhook:", error);
    return Response.json(
      { error: error.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}
