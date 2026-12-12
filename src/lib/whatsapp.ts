export const CLUB_WHATSAPP_NUMBER = "919892357900";
export const CLUB_WHATSAPP_DISPLAY = "+91 9892357900";
export const CLUB_CONTACT_EMAIL = "devanshekunde89@gmail.com";

export interface VolunteerWhatsAppPayload {
  name: string;
  email: string;
  branch: string;
  year: string;
  phone?: string;
  interests: string[];
  note?: string;
}

function formatVolunteerMessage(payload: VolunteerWhatsAppPayload): string {
  const lines = [
    "Hello TCET Green Club! I would like to join as a volunteer.",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Branch: ${payload.branch}`,
    `Year: ${payload.year}`,
    ...(payload.phone ? [`Phone: ${payload.phone}`] : []),
    `Interests: ${payload.interests.join(", ")}`,
    ...(payload.note ? [`Note: ${payload.note}`] : []),
  ];

  return lines.join("\n");
}

/**
 * Formats volunteer sign-up fields into a pre-filled WhatsApp click-to-chat URL.
 */
export function buildVolunteerWhatsAppUrl(
  payload: VolunteerWhatsAppPayload
): string {
  return `https://wa.me/${CLUB_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    formatVolunteerMessage(payload)
  )}`;
}

/**
 * Formats volunteer sign-up fields into a pre-filled mailto URL.
 */
export function buildVolunteerMailtoUrl(
  payload: VolunteerWhatsAppPayload
): string {
  const subject = `TCET Green Club Volunteer Sign-Up — ${payload.name} (${payload.branch} ${payload.year})`;
  return `mailto:${CLUB_CONTACT_EMAIL}?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(formatVolunteerMessage(payload))}`;
}
