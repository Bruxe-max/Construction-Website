export const VERTICALS = [
  "Grade-A Commercial & IT Park",
  "Mega Logistics & Industrial Park",
  "Data Center / Hyperscale Facility",
  "Turnkey Industrial EPC",
] as const;

export const AREAS = [
  "50,000 – 1,50,000 Sq. Ft.",
  "1,50,000 – 5,00,000 Sq. Ft.",
  "5,00,000+ Sq. Ft.",
] as const;

export interface Inquiry {
  company: string;
  vertical: string;
  area: string;
  city: string;
  email: string;
  brief: string;
}

export type InquiryErrors = Partial<Record<keyof Inquiry, string>>;

export const LIMITS: Record<keyof Inquiry, number> = {
  company: 120,
  vertical: 60,
  area: 40,
  city: 80,
  email: 254,
  brief: 2000,
};

// Strips control characters and angle brackets. The server must validate again.
const clean = (value: string, max: number) =>
  value.replace(/[\u0000-\u0009\u000B-\u001F\u007F<>]/g, "").trim().slice(0, max);

export function sanitize(input: Inquiry): Inquiry {
  return {
    company: clean(input.company, LIMITS.company),
    vertical: clean(input.vertical, LIMITS.vertical),
    area: clean(input.area, LIMITS.area),
    city: clean(input.city, LIMITS.city),
    email: clean(input.email, LIMITS.email),
    brief: clean(input.brief, LIMITS.brief),
  };
}

export function validate(data: Inquiry): InquiryErrors {
  const errors: InquiryErrors = {};
  if (data.company.length < 2) errors.company = "Enter your company or organization name.";
  if (!VERTICALS.some((v) => v === data.vertical)) errors.vertical = "Choose a project vertical.";
  if (!AREAS.some((a) => a === data.area)) errors.area = "Choose a built-up area.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(data.email)) {
    errors.email = "Enter a valid corporate email, like name@company.com.";
  }
  return errors;
}

// DEMO ONLY: nothing is transmitted. Replace with a POST to your API route.
export async function submitInquiry(inquiry: Inquiry): Promise<string> {
  await new Promise((resolve) => setTimeout(resolve, 700));
  void inquiry;
  const serial = Math.floor(100 + Math.random() * 900);
  return `VEC-${new Date().getFullYear()}-${serial}`;
}