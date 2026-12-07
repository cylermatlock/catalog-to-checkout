// Shared shape and limits for the "Request Quote" contact form.
// The limits mirror the database insert policy on public.quote_requests so a
// submission that passes here is not rejected by the database.

export const QUOTE_FIELD_LIMITS = {
  name: 200,
  email: 320,
  phone: 50,
  company: 200,
  address: 1000,
  city: 120,
  state: 60,
  zip: 20,
  notes: 5000,
} as const;

export interface QuoteContactForm {
  name: string;
  email: string;
  phone: string;
  company: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  notes: string;
}

export const EMPTY_QUOTE_CONTACT_FORM: QuoteContactForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  address: "",
  city: "",
  state: "",
  zip: "",
  notes: "",
};

const trimmedOrNull = (value: string) => {
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
};

/** Values stored on the quote request: blanks become null, text is trimmed. */
export const quoteContactPayload = (form: QuoteContactForm) => ({
  name: form.name.trim(),
  email: form.email.trim(),
  phone: form.phone.trim(),
  company: trimmedOrNull(form.company),
  address: trimmedOrNull(form.address),
  city: trimmedOrNull(form.city),
  state: trimmedOrNull(form.state),
  zip: trimmedOrNull(form.zip),
  notes: trimmedOrNull(form.notes),
});

/**
 * One-line summary of the location fields for displays and emails, e.g.
 * "Dallas, TX 75201". Returns null when nothing was entered.
 */
export const quoteContactLocation = (location: {
  city?: string | null;
  state?: string | null;
  zip?: string | null;
}) => {
  const city = (location.city ?? "").trim();
  const state = (location.state ?? "").trim();
  const zip = (location.zip ?? "").trim();
  const cityState = [city, state].filter(Boolean).join(", ");
  return [cityState, zip].filter(Boolean).join(" ").trim() || null;
};

/** First problem with the submission, or null when it can be sent. */
export const validateQuoteContactForm = (form: QuoteContactForm): string | null => {
  if (!form.name.trim()) return "Name is required.";
  if (form.name.trim().length > QUOTE_FIELD_LIMITS.name) {
    return `Name must be ${QUOTE_FIELD_LIMITS.name} characters or fewer.`;
  }
  if (!form.email.trim()) return "Email is required.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) return "Enter a valid email address.";
  if (form.email.trim().length > QUOTE_FIELD_LIMITS.email) {
    return `Email must be ${QUOTE_FIELD_LIMITS.email} characters or fewer.`;
  }
  if (!form.phone.trim()) return "Phone is required.";
  if (form.phone.trim().length > QUOTE_FIELD_LIMITS.phone) {
    return `Phone must be ${QUOTE_FIELD_LIMITS.phone} characters or fewer.`;
  }
  for (const field of ["company", "address", "city", "state", "zip", "notes"] as const) {
    if (form[field].trim().length > QUOTE_FIELD_LIMITS[field]) {
      return `${field[0].toUpperCase()}${field.slice(1)} must be ${QUOTE_FIELD_LIMITS[field]} characters or fewer.`;
    }
  }
  return null;
};
