type Parametro = string | string[] | undefined;

export const texto = (valor: Parametro) => (typeof valor === "string" ? valor.trim() : "");

export const numeroDePagina = (valor: Parametro) => (/^[1-9]\d{0,5}$/.test(texto(valor)) ? Number(valor) : 1);
