import { executeQuery } from "../../config/database.js";
import { dateAndTime, monthAbrevAndTime } from "../../utils/formatDate.js";

async function recusarOrdemCompra(req, res) {
  try {
    var { no_ordem_compra, usuario_recusou, motivo } = req.body;
    let situacao;

    const date = new Date();
    const data_atual = await monthAbrevAndTime(date); // DD-MON-YY 00:00
    const formatedDate = await dateAndTime(date); // DD/MM/YYYY 00:00:00

    if (!no_ordem_compra) {
      return res
        .status(400)
        .send({ message: "Precisa informar o número da Ordem de Compra." });
    }

    if (!usuario_recusou) {
      return res
        .status(400)
        .send({ message: "Precisa informar o usuário que autorizou." });
    }

    if (!motivo) {
      motivo = "Recusado por " + usuario_recusou + " " + formatedDate;
    }

    let ssql = ` update TABORDCOMPRA set `;
    ssql += ` TABORDCOMPRA.situacao = cast('RECUSADO' as varchar(20) character set WIN1252) `;
    ssql += ` where TABORDCOMPRA.noordcompra = ${no_ordem_compra} `;
    ssql += ` and TABORDCOMPRA.situacao != 'RECUSADO' `;

    executeQuery(ssql, [], function (err, result) {
      if (err) {
        return res.status(500).json(err);
      } else {
        let ssql2 = ` insert into TABORDCOMPRA_RECUSA `;
        ssql2 += ` ( `;
        ssql2 += ` TABORDCOMPRA_RECUSA.noordcompra, `;
        ssql2 += ` TABORDCOMPRA_RECUSA.item, `;
        ssql2 += ` TABORDCOMPRA_RECUSA.usuario, `;
        ssql2 += ` TABORDCOMPRA_RECUSA.motivorecusa, `;
        ssql2 += ` TABORDCOMPRA_RECUSA.datareg, `;
        ssql2 += ` TABORDCOMPRA_RECUSA.situacao `;
        ssql2 += ` ) `;
        ssql2 += ` values `;
        ssql2 += ` ( `;
        ssql2 += ` ${no_ordem_compra}, `;
        ssql2 += ` (select coalesce(max(T1.ITEM),0)+1  from  TABORDCOMPRA_RECUSA T1 where T1.NOORDCOMPRA = ${no_ordem_compra}), `;
        ssql2 += ` '${usuario_recusou}', '${motivo}', '${data_atual}', 'RECUSADO' `;
        ssql2 += ` ) `;
        ssql2 += ` returning TABORDCOMPRA_RECUSA.situacao, TABORDCOMPRA_RECUSA.motivorecusa `;

        executeQuery(ssql2, [], function (err, result2) {
          if (err) {
            return res.status(500).json(err);
          } else {
            return res.status(200).json(result2);
          }
        });
      }
    });
  } catch (error) {
    res.sendStatus(500);
  }
}

export { recusarOrdemCompra };
