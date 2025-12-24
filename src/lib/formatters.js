export function formatPriceCOP(value) {
  const n = Number(value || 0);
  return n.toLocaleString("es-CO", { style: "currency", currency: "COP" });
}

export function formatPhoneToWa(phone) {
  // deja solo números para wa.me
  return String(phone || "").replace(/[^\d]/g, "");
}

export function formatDateTime(ts) {
  if (!ts) return "";
  const ms = ts.seconds ? ts.seconds * 1000 : Date.now();
  const d = new Date(ms);
  return d.toLocaleString("es-CO");
}
