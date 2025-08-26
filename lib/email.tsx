import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY!);

export async function sendAdminReservationEmail(to: string, payload: {
  fullName: string; email: string; phone?: string;
  date: string; timeSlot: string; partySize: number; notes?: string;
  confirmUrl: string; declineUrl: string;
}) {
  const { fullName, email, phone, date, timeSlot, partySize, notes, confirmUrl, declineUrl } = payload;
  await resend.emails.send({
    from: "Chef Booking <bookings@your-domain.com>",
    to,
    subject: `New reservation · ${date} ${timeSlot}`,
    html: `
      <h2>New reservation request</h2>
      <p><strong>Name:</strong> ${fullName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone ?? "-"}</p>
      <p><strong>Party size:</strong> ${partySize}</p>
      <p><strong>Date:</strong> ${date}</p>
      <p><strong>Time:</strong> ${timeSlot}</p>
      <p><strong>Notes:</strong> ${notes ?? "-"}</p>
      <hr/>
      <p>Moderation:</p>
      <p><a href="${confirmUrl}">✅ Confirm</a> &nbsp; | &nbsp; <a href="${declineUrl}">❌ Decline</a></p>
    `,
  });
}

export async function sendClientConfirmationEmail(to: string, date: string, timeSlot: string) {
  await resend.emails.send({
    from: "Chef Booking <bookings@your-domain.com>",
    to,
    subject: "Your reservation is confirmed ✅",
    html: `<h2>Reservation confirmed</h2>
           <p>Your reservation for <strong>${date}</strong> at <strong>${timeSlot}</strong> is confirmed.</p>`,
  });
}

export async function sendClientDeclinedEmail(to: string, date: string, timeSlot: string) {
  await resend.emails.send({
    from: "Chef Booking <bookings@your-domain.com>",
    to,
    subject: "Reservation update",
    html: `<h2>Reservation unavailable</h2>
           <p>Sorry — the slot on <strong>${date}</strong> at <strong>${timeSlot}</strong> isn’t available.</p>`,
  });
}
