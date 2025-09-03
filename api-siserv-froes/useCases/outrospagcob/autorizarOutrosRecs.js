import { executeQuery } from "../../config/database.js";
import { twoDigitMonthAbrev, dateAndTime } from "../../utils/formatDate.js";

async function autorizarOutrosRecs(req, res) {
  try {
    var { nomovtra, item, autorizado, usuario, motivo } = req.body;

    const date = new Date();
    const data_atual = await twoDigitMonthAbrev(date); // DD-MON-YY
    const formatedDate = await dateAndTime(date); // DD/MM/YYYY 00:00:00

    if (!nomovtra) {
      return res
        .status(400)
        .send({ message: "Precisa informar o número do pedido." });
    }

    if (!item) {
      return res.status(400).send({ message: "Precisa informar o item." });
    }

    if (autorizado == null) {
      return res.status(400).send({
        message: "Precisa informar a operação: Autorizar ou Reprovar.",
      });
    }

    if (!usuario) {
      return res.status(400).send({
        message: "Precisa informar o usuário que autorizou ou reprovou.",
      });
    }

    if (!motivo) {
      motivo = "Autorizado por: " + usuario + " " + formatedDate;
    }

    let ssql = ` update TABMOVTRA_REC set `;

    if (autorizado == "T") {
      ssql += ` TABMOVTRA_REC.obsaut = cast('${motivo}' as varchar(50) character set WIN1252), `;
      ssql += ` TABMOVTRA_REC.usuarioaut = cast('${usuario}' as varchar(15) character set WIN1252), `;
    }

    if (autorizado == "F") {
      ssql += ` TABMOVTRA_REC.obsrepr = cast('${motivo}' as varchar(50) character set WIN1252), `;
      ssql += ` TABMOVTRA_REC.reprovado = cast('T' as varchar(50) character set WIN1252), `;
      ssql += ` TABMOVTRA_REC.usuario = cast('${usuario}' as varchar(50) character set WIN1252), `;
    }

    ssql += ` TABMOVTRA_REC.autorizado = cast('${autorizado}' as varchar(20) character set WIN1252) `;
    ssql += ` where TABMOVTRA_REC.nomovtra = ${nomovtra} `;
    ssql += ` and TABMOVTRA_REC.item = ${item} `;
    ssql += ` returning TABMOVTRA_REC.autorizado `;

    executeQuery(ssql, [], function (err, result) {
      if (err) {
        res.status(500).json(err);
      } else {
        res.status(200).json(result);
      }
    });
  } catch (error) {
    res.sendStatus(500);
  }
}

export { autorizarOutrosRecs };
