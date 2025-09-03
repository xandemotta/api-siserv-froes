import { dateObject, dateString } from "../../utils/formatDate.js";
import {
  getCorrectedText,
  removeLinesWithOnlySymbols,
} from "../../utils/formatText.js";
import {
  nomePattern,
  nomeRegex,
  filiacaoPattern,
  dataNascPattern,
  dataValPattern,
  dataFormat,
  rgPattern,
  rgFormat,
  cpfPattern,
  cpfFormat,
  dateFormatG,
  catCampo,
  catPattern,
  regPattern,
  regFormat,
  nacionalPattern,
  symbolsRegex,
} from "./reconhecerCampos.js";

async function reconhecerCnh(base64Image) {
  const text = await reconhecer(base64Image);
  try {
    var nome;
    var rg;
    var cpf;
    var filiacao = {
      pai: "",
      mae: "",
    };
    var dates = [];
    var dataNasc;
    var dataPrimHab;
    var dataEmissao;
    var dataValidade;
    var categoria;
    var registro;
    var nacionalidade;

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
      "NACIONALIDADE",
      "IDENTIDADE",
      "CAT. HAB",
      "EMISSÃO",
      "REGISTRO",
    ];

    lines = await getCorrectedText(wordlist, lines);
    lines = await removeLinesWithOnlySymbols(lines);

    for (let i = 0; i < lines.length; i++) {
      lines[i] = lines[i].replace(symbolsRegex, "");
      if (nome == undefined || nome == "") {
        if (nomePattern.test(lines[i])) {
          nome = lines[i + 1].replace(nomeRegex, "");
        }
      }

      if (rgPattern.test(lines[i])) {
        rg = rgFormat.exec(lines[i + 1])[0];
        rg = rg.replace(/\s+/g, "").trim();
      }

      if (cpfPattern.test(lines[i])) {
        if (cpfFormat.exec(lines[i + 1])[0]) {
          cpf = cpfFormat.exec(lines[i + 1])[0];
          cpf = cpf.replace(/\s+/g, "").trim();
        }
      }

      if (filiacaoPattern.test(lines[i])) {
        filiacao.pai = lines[i + 1].replace(nomeRegex, "");
        filiacao.mae = lines[i + 2].replace(nomeRegex, "");
      }

      const dateMatches = lines[i].match(dateFormatG);
      if (dateMatches) {
        for (const date of dateMatches) {
          // if (dates.includes(date)) {
          //   continue;
          // }
          dates.push(date);
        }
      }

      if (catPattern.test(lines[i])) {
        categoria = lines[i + 1].replace(nomeRegex, "");
      }

      if (regPattern.test(lines[i])) {
        if (regFormat.exec(lines[i + 1])) {
          registro = regFormat.exec(lines[i + 1])[0];
        } else {
          registro = null;
        }
      }

      if (nacionalPattern.test(lines[i])) {
        nacionalidade = lines[i + 1].replace(nomeRegex, "");
      }
    }

    for (let i = 0; i < dates.length; i++) {
      dates[i] = await dateObject(dates[i]);
    }

    dates.sort((a, b) => {
      return a - b;
    });

    dataNasc = await dateString(dates[0]);
    dataPrimHab = await dateString(dates[1]);
    dataEmissao = await dateString(dates[2]);
    dataValidade = await dateString(dates[3]);

    const dados = {
      nome: nome.startsWith(" ") ? nome.trim() : nome,
      rg,
      cpf,
      filiacao: {
        pai: filiacao.pai.startsWith(" ") ? filiacao.pai.trim() : filiacao.pai,
        mae: filiacao.mae.startsWith(" ") ? filiacao.mae.trim() : filiacao.mae,
      },
      dataNasc,
      dataPrimHab,
      dataEmissao,
      dataValidade,
      categoria,
      registro,
      nacionalidade,
    };

    // let texto = lines.join("\n");
    let texto = lines;
    const result = {
      dados,
      message: "Sucesso ao reconhecer RG!",
      texto,
    };

    return result;
  } catch (err) {
    const message =
      "Falha ao reconhecer CNH, tente uma imagem com qualidade melhor.";
    return { error: err, message: message };
  }
}

export { reconhecerCnh };
