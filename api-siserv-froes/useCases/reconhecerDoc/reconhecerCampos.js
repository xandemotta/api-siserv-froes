export const nomeCampo = "NOME";
export const filiacaoCampo = "FILIAÇÃO";
export const dataNascCampo = "DATA" || "NASCIMENTO";
export const dataValCampo = "VALIDADE";
export const natCampo = "NATURALIDADE";
export const rgCampo = "GERAL|IDENTIDADE";
export const cpfCampo = "CPF";
export const catCampo = "HAB";
export const regCampo = "REGISTRO";
export const nacionalCampo = "NACIONALIDADE";

export const nomePattern = new RegExp(`.*${nomeCampo}.*`, "i");
export const filiacaoPattern = new RegExp(`.*${filiacaoCampo}.*`, "i");
export const dataNascPattern = new RegExp(`.*${dataNascCampo}.*`, "i");
export const dataValPattern = new RegExp(`.*${dataValCampo}.*`, "i");
export const natCampoPattern = new RegExp(`.*${natCampo}.*`, "i");
export const rgPattern = new RegExp(`.*(?:${rgCampo}\\s*\\d+).*`, "i");
export const cpfPattern = new RegExp(`.*${cpfCampo}.*`, "i");
export const catPattern = new RegExp(`.*${catCampo}.*`, "i");
export const regPattern = new RegExp(`.*${regCampo}.*`, "i");
export const nacionalPattern = new RegExp(`.*${nacionalCampo}.*`, "i");

export const dataFormat = /(\d{2}\/\d{2}\/\d{4})/;
export const dateFormatG = /\d{2}\/\d{2}\/\d{4}/g;
export const regFormat = /\b\d{10}\b/g;
export const cpfFormat = /[0-9.\- ]+/;
export const rgFormat = /[0-9.-]+/;
export const nomeRegex =
  /[a-z0-9\u2000-\u206F\u2E00-\u2E7F!\"#$%&'()*+,\-./:;<=>?@\[\\\]^_`{|}~ ]{2,}|NOME|FILIAÇÃO|NATURALIDADE|DATA DE NASCIMENTO|NASCIMENTO|DATA DE/g;
export const symbolsRegex = /[!"#$%&'()*+:;<=>?@\[\\\]_{|}]/g;
