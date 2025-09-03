import { executeQuery } from "../../config/database.js";

async function ctesNaoAverbados(req, res) {
  try {
    let ssql = ` SELECT `;
    ssql += ` TABEMP.nfaemp, `;
    ssql += ` TABCTRC.noctrc, `;
    ssql += ` TABCTRC.DATAEMI, `;
    ssql += ` TABCTRC.totalnf, `;
    ssql += ` TABCTRC.placacav, `;
    ssql += ` TABCTRC.placacar, `;
    ssql += ` TABCTRC.placacar2, `;
    ssql += ` TABCTRC.container, `;
    ssql += ` CIDCOL.nomcid || '/' || CIDCOL.ufcid || ' - ' || CIDENT.nomcid || '/' || CIDENT.ufcid AS ROTA `;
    ssql += ` FROM `;
    ssql += ` TABCTRC `;
    ssql += ` INNER JOIN `;
    ssql += ` TABEMP ON TABCTRC.noemp = TABEMP.noemp `;
    ssql += ` INNER JOIN `;
    ssql += ` TABCLI COL ON COL.NOCLI = TABCTRC.nocli_col `;
    ssql += ` INNER JOIN `;
    ssql += ` TABCID CIDCOL ON CIDCOL.NOCID = COL.NOCID `;
    ssql += ` INNER JOIN `;
    ssql += ` TABCLI ENT ON ENT.NOCLI = TABCTRC.nocli_ent `;
    ssql += ` INNER JOIN `;
    ssql += ` TABCID CIDENT ON CIDENT.NOCID = ENT.NOCID `;
    ssql += ` WHERE `;
    ssql += ` TABCTRC.averb_prot IS NULL `;
    ssql += ` AND TABCTRC.AVERB_DATA IS NULL `;
    ssql += ` AND TABCTRC.STATUSCTE = 'CONCLUIDO' `;
    ssql += ` AND TABCTRC.dataemi > '01-jan-2023' `;
    ssql += ` AND (TABCTRC.averb_arquivar = 'F' OR TABCTRC.averb_arquivar IS NULL) `;
    ssql += ` ORDER BY `;
    ssql += ` TABCTRC.dataemi ASC; `;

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

export { ctesNaoAverbados };
