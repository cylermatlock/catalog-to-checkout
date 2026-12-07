import { describe, expect, it } from "vitest";
import {
  EMPTY_QUOTE_CONTACT_FORM,
  QUOTE_FIELD_LIMITS,
  quoteContactLocation,
  quoteContactPayload,
  validateQuoteContactForm,
} from "@/lib/quoteRequest";

const base = {
  ...EMPTY_QUOTE_CONTACT_FORM,
  name: "Cyler Matlock",
  email: "cyler@example.com",
  phone: "214-555-0100",
};

describe("Quote request city, state and ZIP", () => {
  it("saves the city, state and ZIP the customer typed, trimmed", () => {
    const payload = quoteContactPayload({ ...base, city: "  Dallas ", state: " TX ", zip: " 75201 " });
    expect(payload.city).toBe("Dallas");
    expect(payload.state).toBe("TX");
    expect(payload.zip).toBe("75201");
  });

  it("leaves the location fields null when the customer skips them", () => {
    const payload = quoteContactPayload({ ...base, city: "   ", state: "", zip: "  " });
    expect(payload.city).toBeNull();
    expect(payload.state).toBeNull();
    expect(payload.zip).toBeNull();
    expect(payload.name).toBe("Cyler Matlock");
  });

  it("shows city, state and ZIP as one line for the admin and the email", () => {
    expect(quoteContactLocation({ city: "Dallas", state: "TX", zip: "75201" })).toBe("Dallas, TX 75201");
    expect(quoteContactLocation({ city: "Dallas", state: null, zip: null })).toBe("Dallas");
    expect(quoteContactLocation({ city: null, state: "TX", zip: "75201" })).toBe("TX 75201");
    expect(quoteContactLocation({ city: "", state: null, zip: "   " })).toBeNull();
  });

  it("keeps the optional location limits from the database policy", () => {
    expect(QUOTE_FIELD_LIMITS.city).toBe(120);
    expect(QUOTE_FIELD_LIMITS.state).toBe(60);
    expect(QUOTE_FIELD_LIMITS.zip).toBe(20);

    expect(validateQuoteContactForm({ ...base, zip: "12345678901234567890" })).toBeNull();
    expect(validateQuoteContactForm({ ...base, zip: "123456789012345678901" })).toBe(
      "Zip must be 20 characters or fewer.",
    );
    expect(validateQuoteContactForm({ ...base, city: "a".repeat(121) })).toBe(
      "City must be 120 characters or fewer.",
    );
    expect(validateQuoteContactForm({ ...base, state: "a".repeat(61) })).toBe(
      "State must be 60 characters or fewer.",
    );
  });

  it("still requires name, email and phone", () => {
    expect(validateQuoteContactForm({ ...base, city: "Dallas", phone: "" })).toBe("Phone is required.");
    expect(validateQuoteContactForm({ ...base, email: "not-an-email" })).toBe(
      "Enter a valid email address.",
    );
    expect(validateQuoteContactForm(base)).toBeNull();
  });
});
