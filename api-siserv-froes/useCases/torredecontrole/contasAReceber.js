import { executeQuery } from "../../config/database.js";

async function contasAReceber(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` tabemp.nfaemp, `;
    ssql += ` (select financ_documentos.documentos `;
    ssql += ` from financ_documentos(TABREC.NOREC))docfiscal, `;
    ssql += ` norec, `;
    ssql += ` tabrec.valor, `;
    ssql += ` tabrec.datavcto, `;
    ssql += ` tabfat.nofat, `;
    ssql += ` case `;
    ssql += ` when tabrec.datavcto < current_timestamp then TRUNC(current_timestamp - tabrec.datavcto) `;
    ssql += ` else "" `;
    ssql += ` end DIAS_ATRASO, `;
    ssql += ` (select listacntr_rec.container from listacntr_rec(tabrec.norec))listacntr, `;
    ssql += ` tabrec.nocli, tabcli.nomcli cliente `;
    ssql += ` from tabrec `;
    ssql += ` left outer join tabfat on tabfat.norec = tabrec.norec `;
    ssql += ` left outer join tabemp on tabemp.noemp = tabrec.noemp `;
    ssql += ` left outer join tabcli on tabcli.nocli = tabrec.nocli `;
    ssql += ` where (((TABrec.valor + tabrec.juros - tabrec.desconto - 0.000001) > TABrec.TOTALPG) or (TABREC.DESCBANCO = "T") `;
    ssql += ` and (tabrec.descbanco_datapgto is null)) `;
    ssql += ` and (TABREC.CANCELADO = "F" or TABREC.CANCELADO is null) `;
    ssql += ` and (TABREC.ARQUIVAR = "F" or TABREC.ARQUIVAR is null) `;
    ssql += ` and tabrec.totalpg <> 0 `;
    ssql += ` order by `;
    ssql += ` datavcto `;

    console.log(ssql);

    executeQuery(ssql, [], function (err, result) {
      if (err) {
        console.log(err, ssql);
        res.status(500).json(err);
      } else {
        res.status(200).json(result);
      }
    });
  } catch (error) {
    res.sendStatus(500);
  }
}

export { contasAReceber };
