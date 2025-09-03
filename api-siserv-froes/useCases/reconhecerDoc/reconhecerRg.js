import { getCorrectedText } from "../../utils/formatText.js";
import { reconhecer } from "../../utils/reconhecer.js";
import {
  nomePattern,
  nomeRegex,
  filiacaoPattern,
  dataNascPattern,
  dataFormat,
  natCampoPattern,
  rgPattern,
  rgFormat,
  cpfPattern,
  cpfFormat,
} from "./reconhecerCampos.js";

async function reconhecerRg(base64Image) {
  const text = await reconhecer(base64Image);

  try {
    var nome;
    var rg;
    var cpf;
    var filiacao = {
      pai: "",
      mae: "",
    };
    var dataNasc;
    var naturalidade;

    var lines = text.split("\n");
    const words = [];

    lines.forEach((i) => {
      let word = i.split(/\s+/);
      words.push(word);
    });

    const wordsArray = [];

    for (const subArray of words) {
      wordsArray.push(...subArray);
    }

    const wordlist = [
      "NOME",
      "REGISTRO",
      "GERAL",
      "CPF",
      "FILIAÇÃO",
      "EXPEDIÇÃO",
      "NATURALIDADE",
      "NASCIMENTO",
    ];

    lines = await getCorrectedText(wordlist, lines);

    if (naturalidade == undefined) {
      naturalidade = "";
    }

    if (dataNasc == undefined) {
      dataNasc = "";
    }

    for (let i = 0; i < lines.length; i++) {
      if (nomePattern.test(lines[i])) {
        nome = lines[i].replace(nomeRegex, "");
      }

      if (rgPattern.test(lines[i])) {
        rg = rgFormat.exec(lines[i])[0];
        rg = rg.replace(/\s+/g, "").trim();
      }

      if (cpfPattern.test(lines[i])) {
        if (
          cpfFormat.exec(lines[i])[0] &&
          cpfFormat.exec(lines[i])[0].length > 11
        ) {
          cpf = cpfFormat.exec(lines[i])[0];
          cpf = cpf.replace(/\s+/g, "").trim();
        } else if (
          cpfFormat.exec(lines[i + 1])[0] &&
          cpfFormat.exec(lines[i + 1])[0].length > 11
        ) {
          cpf = cpfFormat.exec(lines[i + 1])[0];
          cpf = cpf.replace(/\s+/g, "").trim();
        }
      }

      let filiacaoIndex;
      if (filiacaoPattern.test(lines[i])) {
        if (lines[i].replace(nomeRegex, "")) {
          filiacao.pai = lines[i].replace(nomeRegex, "");
          filiacaoIndex = i;
        } else if (lines[i + 1].replace(nomeRegex, "")) {
          filiacao.pai = lines[i + 1].replace(nomeRegex, "");
          filiacaoIndex = i + 1;
        } else {
          filiacao.pai = "";
        }
        if (lines[filiacaoIndex + 1].replace(nomeRegex, "")) {
          filiacao.mae = lines[filiacaoIndex + 1].replace(nomeRegex, "");
        } else {
          filiacao.mae = "";
        }
      }

      if (dataNascPattern.test(lines[i])) {
        dataNasc = lines[i + 1];
        if (dataFormat.test(dataNasc)) {
          dataNasc = dataFormat.exec(dataNasc)[0];
        } else {
          dataNasc = "";
        }
      }

      if (natCampoPattern.test(lines[i])) {
        naturalidade = lines[i].replace(nomeRegex, "");
        naturalidade = naturalidade.startsWith(" ")
          ? naturalidade.trim()
          : naturalidade;
        if (naturalidade == "") {
          naturalidade = lines[i + 1].replace(nomeRegex, "");
        }
      }
    }

    const dados = {
      nome: nome.startsWith(" ") ? nome.trim() : nome,
      rg,
      cpf,
      filiacao: {
        pai: filiacao.pai.startsWith(" ") ? filiacao.pai.trim() : filiacao.pai,
        mae: filiacao.mae.startsWith(" ") ? filiacao.mae.trim() : filiacao.mae,
      },
      dataNasc,
      naturalidade,
    };

    const result = {
      result: dados,
      retorno_mm: "Sucesso ao reconhecer RG!",
      texto: lines,
    };

    return result;
  } catch (err) {
    const retorno_mm =
      "Falha ao reconhecer RG, tente uma imagem com qualidade melhor.";
    return { error: err, retorno_mm: retorno_mm };
  }
}

export { reconhecerRg };
