const moneda = new Intl.NumberFormat("es-SV", { style: "currency", currency: "USD" });
const fecha = new Intl.DateTimeFormat("es-SV", { dateStyle: "long", timeZone: "America/El_Salvador" });

export const precio = (valor: number) => moneda.format(valor);
export const dia = (valor: string) => fecha.format(new Date(valor));
