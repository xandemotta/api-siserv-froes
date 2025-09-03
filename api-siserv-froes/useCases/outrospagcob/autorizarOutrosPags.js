import { executeQuery } from "../../config/database.js";
import { twoDigitMonthAbrev, dateAndTime } from "../../utils/formatDate.js";

async function autorizarOutrosPags(req, res) {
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
      motivo = "Pagamento autorizado por: " + usuario + " " + formatedDate;
    }

    let ssql = ` update TABMOVTRA_PG set `;

    if (autorizado == "T") {
      ssql += ` TABMOVTRA_PG.obsaut = cast('${motivo}' as varchar(50) character set WIN1252), `;
      ssql += ` TABMOVTRA_PG.dataaut = '${data_atual}', `;
      ssql += ` TABMOVTRA_PG.usuarioaut = cast('${usuario}' as varchar(15) character set WIN1252), `;
    }

    if (autorizado == "F") {
      motivo = "Pagamento reprovado por: " + usuario + " " + formatedDate;
      ssql += ` TABMOVTRA_PG.obsrepr = cast('${motivo}' as varchar(50) character set WIN1252), `;
      ssql += ` TABMOVTRA_PG.reprovado = cast('T' as varchar(50) character set WIN1252), `;
      ssql += ` TABMOVTRA_PG.usuario = cast('${usuario}' as varchar(50) character set WIN1252), `;
    }

    ssql += ` TABMOVTRA_PG.autorizado = cast('${autorizado}' as varchar(20) character set WIN1252) `;
    ssql += ` where TABMOVTRA_PG.nomovtra = ${nomovtra} `;
    ssql += ` and TABMOVTRA_PG.item = ${item} `;
    ssql += ` returning TABMOVTRA_PG.autorizado `;

    executeQuery(ssql, [], function (err, result) {
      if (err) {
        res.status(500).json(err);
      } else {
        if (autorizado == "F") {
          let ssql2 = ` delete from TABMOVTRA_PG `;
          ssql2 += ` where NOMOVTRA = ${nomovtra} `;
          ssql2 += ` and ITEM = ${item} `;

          executeQuery(ssql2, [], function (err2, result2) {
            if (err2) {
              res.status(500).json(err2);
            } else {
              res.status(200).json(result2);
            }
          });
        }
        res.status(200).json(result);
      }
    });
  } catch (error) {
    res.sendStatus(500);
  }
}

export { autorizarOutrosPags };
