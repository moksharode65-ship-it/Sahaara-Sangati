export const ORG_EMAIL = "sahaarasangati@gmail.com";

export function fieldValue(data: FormData, key: string) {
  return String(data.get(key) ?? "").trim();
}

export function openEmail(
  subject: string,
  lines: Array<[label: string, value: string]>,
) {
  const body = [
    "Sent from the Sahaara Sangati website.",
    "",
    ...lines
      .filter(([, value]) => value.length > 0)
      .map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  window.location.href = `mailto:${ORG_EMAIL}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}

export function mailtoHref(
  subject: string,
  lines: Array<[label: string, value: string]> = [],
) {
  const body = [
    "Sent from the Sahaara Sangati website.",
    "",
    ...lines
      .filter(([, value]) => value.length > 0)
      .map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  return `mailto:${ORG_EMAIL}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;
}
