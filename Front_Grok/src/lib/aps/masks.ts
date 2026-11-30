export const onlyDigits = (v: string) => v.replace(/\D/g, "");

/** 000.000.000-00 */
export function maskCpf(v: string) {
  return onlyDigits(v)
    .slice(0, 11)
    .replace(/^(\d{3})(\d)/, "$1.$2")
    .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1-$2");
}

/** Fixo: (00) 0000-0000 | Celular: (00) 00000-0000 */
export function maskFone(v: string) {
  const d = onlyDigits(v).slice(0, 11);
  if (!d) return "";
  if (d.length <= 2) return `(${d}`;
  const ddd = d.slice(0, 2);
  const num = d.slice(2);
  if (num.length <= 4) return `(${ddd}) ${num}`;
  const corte = d.length === 11 ? 5 : 4;
  return `(${ddd}) ${num.slice(0, corte)}-${num.slice(corte)}`;
}
