import { executeQuery } from "../../config/database.js";

async function ordemCompra(req, res) {
  try {
    const { dataInicial, dataFinal } = req.body;

    let ssql = ` select `;
    ssql += ` tabordcompra.noordcompra, `;
    ssql += ` tabordcompra.noemp, `;
    ssql += ` tabordcompra.datapedido, `;
    ssql += ` tabordcompra.dataprevcompra, `;
    ssql += ` tabordcompra.nocli, `;
    ssql += ` CAST(tabordcompra.usuariosolicitante AS varchar(20) character SET WIN1252)usuariosolicitante, `;
    ssql += ` vlrtotal, `;
    ssql += ` CAST(tabordcompra.situacao AS varchar(20) character SET WIN1252)situacao, `;
    ssql += ` tabordcompra.nopg, `;
    ssql += ` tabordcompra.noparc, `;
    ssql += ` tabordcompra.nomanut, `;
    ssql += ` CAST(tabordcompra.usuarioautorizou AS varchar(20) character SET WIN1252)usuarioautorizou, `;
    ssql += ` CAST(tabordcompra.motivo AS varchar(50) character SET WIN1252)motivo, `;
    ssql += ` tabordcompra.dataautorizacao, `;
    ssql += ` tabordcompra.totalparcelas, `;
    ssql += ` tabordcompra.totaldesc, `;
    ssql += ` CAST(tabordcompra.obs AS varchar(500) character SET WIN1252)obs, `;
    ssql += ` CAST(tabordcompra.pedido AS varchar(20) character SET WIN1252)pedido, `;
    ssql += ` CAST(tabordcompra.usuario AS varchar(20) character SET WIN1252)usuario, `;
    ssql += ` tabordcompra.datareg, `;
    ssql += ` tabordcompra.dataalt, `;
    ssql += ` CAST(tabordcompra.descricaosolicitacao AS varchar(500) character SET WIN1252)descricaosolicitacao, `;
    ssql += ` tabordcompra.datapreventrega, `;
    ssql += ` tabordcompra.datanecessidade, `;
    ssql += ` tabordcompra.notippag, `;
    ssql += ` CAST(tabordcompra.arquivar AS varchar(20) character SET WIN1252)arquivar, `;
    ssql += ` CAST(tabordcompra.arquivarusuario AS varchar(20) character SET WIN1252)arquivarusuario, `;
    ssql += ` tabordcompra.noorcamento `;
    ssql += ` from tabordcompra `;

    if (dataInicial && dataFinal) {
      ssql += ` where tabordcompra.datareg `;
      ssql += ` between '${dataInicial}' and '${dataFinal}' `;
    }

    if (dataFinal && !dataInicial) {
      ssql += ` where tabordcompra.datareg `;
      ssql += ` <= '${dataFinal}' `;
    }

    if (dataInicial && !dataFinal) {
      ssql += ` where tabordcompra.datareg `;
      ssql += ` >= '${dataInicial}' `;
    }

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

export { ordemCompra };
