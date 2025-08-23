import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const body = await req.json();

    console.log("Webhook payload:", body);

    // Contoh: ambil data event scheduling
    if (body.event && body.payload) {
      const { event, payload } = body;

      if (event === "invitee.created") {
        console.log("Ada booking baru:", payload);
        // Bisa lu simpan ke DB, kirim notifikasi, dsb
      }

      if (event === "invitee.canceled") {
        console.log("Booking dibatalkan:", payload);
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Error di webhook:", err);
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
