import type {
  ShippingFormErrors,
  ShippingFormValues,
} from "@/types/checkout";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[6-9]\d{9}$/;
const POSTAL_CODE_REGEX = /^\d{6}$/;

export function validateShippingField<K extends keyof ShippingFormValues>(
  field: K,
  value: ShippingFormValues[K]
): string | undefined {
  if (field === "shippingMethod") {
    return value ? undefined : "Please select a shipping method.";
  }

  const trimmed = String(value).trim();

  switch (field) {
    case "fullName":
      if (!trimmed) return "Full name is required.";
      if (trimmed.length < 2) return "Enter at least 2 characters.";
      return undefined;

    case "email":
      if (!trimmed) return "Email address is required.";
      if (!EMAIL_REGEX.test(trimmed)) return "Enter a valid email address.";
      return undefined;

    case "phone": {
      const digits = trimmed.replace(/\D/g, "");
      if (!digits) return "Phone number is required.";
      if (!PHONE_REGEX.test(digits)) {
        return "Enter a valid 10-digit mobile number.";
      }
      return undefined;
    }

    case "addressLine1":
      if (!trimmed) return "Street address is required.";
      if (trimmed.length < 5) return "Enter a complete street address.";
      return undefined;

    case "city":
      if (!trimmed) return "City is required.";
      if (trimmed.length < 2) return "Enter a valid city name.";
      return undefined;

    case "state":
      if (!trimmed) return "State is required.";
      if (trimmed.length < 2) return "Enter a valid state name.";
      return undefined;

    case "postalCode":
      if (!trimmed) return "PIN code is required.";
      if (!POSTAL_CODE_REGEX.test(trimmed)) {
        return "Enter a valid 6-digit PIN code.";
      }
      return undefined;

    default:
      return undefined;
  }
}

export function validateShippingForm(values: ShippingFormValues): {
  isValid: boolean;
  errors: ShippingFormErrors;
} {
  const errors: ShippingFormErrors = {};
  const fields: (keyof ShippingFormValues)[] = [
    "fullName",
    "email",
    "phone",
    "addressLine1",
    "city",
    "state",
    "postalCode",
    "shippingMethod",
  ];

  for (const field of fields) {
    const error = validateShippingField(field, values[field]);
    if (error) {
      errors[field] = error;
    }
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

