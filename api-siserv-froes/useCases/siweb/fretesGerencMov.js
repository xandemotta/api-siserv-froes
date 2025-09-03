import { executeQuery } from "../../config/database.js";

async function fretesGerencMov(req, res) {
  const { cgccli, dataini, datafin, orderBy, sort } = req.body;

  // if (!cgccli) {
  //   return res
  //     .status(400)
  //     .send({ message: "Precisa informar o CNPJ do cliente." });
  // }

  if (!dataini || !datafin) {
    return res
      .status(400)
      .send({ message: "Precisa informar dataini e datafin." });
  }

  try {
    let ssql = `SELECT
      TABMOVTRA.NOMOVTRA, 
      TABMOVTRA.DATA,
      TABMOVTRA.PROCESSO,
      TABMOVTRA.DATAENTREGA,
      TABMOVTRA.DATAENTREGUE,
      TABSTATUSFRE.NOMSTATUSFRE,
      TABTIPCARGA.NOMTIPCARGA,
      TABMOVTRA.CONTAINER,
      DEST.NOMCLI AS DESTINATARIO,
      (SELECT PEDIDO_ROTA.ROTA FROM PEDIDO_ROTA(TABMOVTRA.NOMOVTRA)) AS ROTA,
      MOT.NOMCLI AS MOTORISTA,
      MOT.CGCCLI AS CPF,
      TABMOVTRA.PLACACAV,
      TABMOVTRA.PLACACAR,
      TABMOVTRA.PLACACAR2,

      (select docfiscal_pedido.docfiscal
        from docfiscal_pedido(TABMOVTRA.nomovtra))DOCFISCAL,

      (select docfiscal_pedido.tipodocfiscal
       from docfiscal_pedido(TABMOVTRA.nomovtra))TIPODOC,

      (select pedido_totaisnf.vlrtotal
         from pedido_totaisnf(TABMOVTRA.NOMOVTRA))VLRTOTALNF,
      (select pedido_totaisnf.qtdevol
        from pedido_totaisnf(TABMOVTRA.NOMOVTRA))QTDEVOL,
      (select pedido_totaisnf.pesototal
        from pedido_totaisnf(TABMOVTRA.NOMOVTRA))PESOTOTALNF,
      (select docfiscal_pedido.doccliente
        from docfiscal_pedido(TABMOVTRA.nomovtra))DOCCLIENTE,

      COALESCE(TABMOVTRA.VLRFRETE, 0) AS VLRVENDAFRETE,
      COALESCE(TABMOVTRA.VLRPED, 0) AS VLRVENDAPED,
      COALESCE(TABMOVTRA.VLRGRIS, 0) AS VLRVENDAGRIS,
      COALESCE(TABMOVTRA.VLRSEG, 0) AS VLRVENDASEG,
      COALESCE(TABMOVTRA.VLRIMPOSTO, 0) AS VLRVENDAICMS,
      COALESCE(TABMOVTRA.VLROUT, 0) AS VLRVENDAOUTRAS,
      (COALESCE(TABMOVTRA.VLRFRETE, 0) +
      COALESCE(TABMOVTRA.VLRPED, 0) +
      COALESCE(TABMOVTRA.VLRGRIS, 0) +
      COALESCE(TABMOVTRA.VLRSEG, 0) +
      COALESCE(TABMOVTRA.VLRIMPOSTO, 0) +
      COALESCE(TABMOVTRA.VLROUT, 0)) AS TOTALVENDA,

      (select count(tabcomprovante.nomovtra) from tabcomprovante where tabcomprovante.nomovtra = tabmovtra.nomovtra)qtdecomprovante,
      (select count(tabfallow.nomovtra) from tabfallow where tabfallow.nomovtra = tabmovtra.nomovtra)qtdefollow,
      (select count(tabmovtra_oco.nomovtra) from tabmovtra_oco where tabmovtra_oco.nomovtra = tabmovtra.nomovtra)qtdeocorrencia,
      (select count(PORTAL_PEDIDO_DOCFISCAL.tipo) from PORTAL_PEDIDO_DOCFISCAL(tabmovtra.nomovtra))documentos

      FROM TABMOVTRA
      LEFT OUTER JOIN TABCLI CLI ON CLI.NOCLI = TABMOVTRA.NOCLI
      LEFT OUTER JOIN TABCLI DEST ON DEST.NOCLI = TABMOVTRA.NOCLI_DEST
      LEFT OUTER JOIN TABCLI MOT ON MOT.NOCLI = TABMOVTRA.NOMOT
      LEFT OUTER JOIN TABSTATUSFRE ON TABSTATUSFRE.NOSTATUSFRE = TABMOVTRA.NOSTATUSFRE
      LEFT OUTER JOIN TABTIPCARGA ON TABTIPCARGA.NOTIPCARGA = TABMOVTRA.NOTIPCARGA
      WHERE ((TABMOVTRA.CANCELADO = 'F') OR (TABMOVTRA.CANCELADO IS NULL))
      AND TABMOVTRA.DATA BETWEEN '${dataini}' AND '${datafin}' `;

    if (cgccli) {
      ssql += ` AND (TABMOVTRA.NOCLI IN (
          SELECT NOCLI FROM TABCLI
          WHERE CGCCLI = '${cgccli}'
          OR NOREDE = (SELECT NOREDE FROM TABCLI WHERE CGCCLI = '${cgccli}' AND NOREDE IS NOT NULL)
      )) `;
    }

    ssql += ` ORDER BY ${
      orderBy ? `${orderBy} ${sort || "ASC"}` : "TABMOVTRA.NOMOVTRA DESC "
    }`;

    executeQuery(ssql, [], (err, result) => {
      if (err) {
        console.error("Database error:", err);
        res.status(500).json(err);
      } else {
        res.status(200).json(result);
      }
    });
  } catch (error) {
    res.sendStatus(500);
  }
}

export { fretesGerencMov };
