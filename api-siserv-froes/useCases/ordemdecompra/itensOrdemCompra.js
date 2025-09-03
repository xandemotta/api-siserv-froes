import { executeQuery } from "../../config/database.js";

async function itensOrdemCompra(req, res) {
  try {
    const { noOrdemCompra } = req.body;

    const date = new Date();
    const currentYear = String(date.getFullYear());

    let ssql = ` select `;
    ssql += ` TABORDCOMPRA_ITEM.noordcompra, `;
    ssql += ` TABORDCOMPRA_ITEM.item, `;
    ssql += ` TABORDCOMPRA_ITEM.descr, `;
    ssql += ` TABORDCOMPRA_ITEM.placa, `;
    ssql += ` TABORDCOMPRA_ITEM.obs, `;
    ssql += ` (select vnomdesp from despesas(TABORDCOMPRA.noemp, TABORDCOMPRA_ITEM.nodes, null)), `;
    ssql += ` TABORDCOMPRA_ITEM.usuario, `;
    ssql += ` TABORDCOMPRA_ITEM.datareg, `;
    ssql += ` TABORDCOMPRA_ITEM.dataalt, `;
    ssql += ` TABORDCOMPRA_ITEM.qtde, `;
    ssql += ` TABORDCOMPRA_ITEM.vlrunit, `;
    ssql += ` TABORDCOMPRA_ITEM.vlrtotal, `;
    ssql += ` TABORDCOMPRA_ITEM.usuarioresp, `;
    ssql += ` TABORDCOMPRA_ITEM.autorizado, `;
    ssql += ` TABORDCOMPRA_ITEM.nogruresp, `;
    ssql += ` TABORDCOMPRA_ITEM.nopg, `;
    ssql += ` TABORDCOMPRA_ITEM.noparc, `;
    ssql += ` TABORDCOMPRA_ITEM.nomanut, `;
    ssql += ` TABORDCOMPRA_ITEM.vlrdesc, `;
    ssql += ` TABORDCOMPRA_ITEM.noclassfiscal `;
    ssql += ` from TABORDCOMPRA_ITEM `;
    ssql += ` left outer join TABORDCOMPRA on TABORDCOMPRA.noordcompra = TABORDCOMPRA_ITEM.noordcompra `;
    ssql += ` where TABORDCOMPRA_ITEM.noordcompra = ${noOrdemCompra}`;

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

export { itensOrdemCompra };
