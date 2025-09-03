import { executeQuery } from "../../config/database.js";
import { dateAndTime, twoDigitMonthAbrev } from "../../utils/formatDate.js";

async function autorizarOrdemCompra(req, res) {
  try {
    var { no_ordem_compra, usuario_autorizou, motivo } = req.body;

    const date = new Date();
    const data_atual = await twoDigitMonthAbrev(date); // DD-MON-YY
    const formatedDate = await dateAndTime(date); // DD/MM/YYYY 00:00:00

    if (!no_ordem_compra) {
      return res
        .status(400)
        .send({ message: "Precisa informar o número da Ordem de Compra." });
    }

    if (!usuario_autorizou) {
      return res
        .status(400)
        .send({ message: "Precisa informar o usuário que autorizou." });
    }

    if (!motivo) {
      motivo = "Autorizado por " + usuario_autorizou + " " + formatedDate;
    }

    let ssql = ` update TABORDCOMPRA set `;
    ssql += ` TABORDCOMPRA.situacao = cast('AUTORIZADO' as varchar(20) character set WIN1252), `;
    ssql += ` TABORDCOMPRA.usuarioautorizou = cast('${usuario_autorizou}' as varchar(15) character set WIN1252), `;
    ssql += ` TABORDCOMPRA.motivo = cast('${motivo}' as varchar(50) character set WIN1252), `;
    ssql += ` TABORDCOMPRA.dataautorizacao = '${data_atual}' `;
    ssql += ` where TABORDCOMPRA.noordcompra = ${no_ordem_compra} `;
    ssql += ` returning TABORDCOMPRA.situacao `;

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

export { autorizarOrdemCompra };
