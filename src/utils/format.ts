/** Formats a numeric INR amount with Indian grouping (e.g. ₹1,500). */
export function formatINR(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

