import { executeQuery } from "../../config/database.js";

async function mdfesEmAberto(req, res) {
  try {
    let ssql = ` SELECT `;
    ssql += ` TABEMP.nfaemp, `;
    ssql += ` TABMDFE.nomdfe, `;
    ssql += ` TABMDFE.numero, `;
    ssql += ` CAST(TABMDFE.placacav AS varchar(7) character SET WIN1252) AS placacav, `;
    ssql += ` CAST(TABMDFE.placacar AS varchar(7) character SET WIN1252) AS placacar, `;
    ssql += ` CAST(TABMDFE.placacar2 AS varchar(7) character SET WIN1252) AS placacar2, `;
    ssql += ` CAST(TABCLI.nomcli AS varchar(60) character SET WIN1252) AS nomcli, `;
    ssql += ` TABMDFE.vlrcarga, `;
    ssql += ` TABMDFE.pesocarga, `;
    ssql += ` CAST(TABMDFE.usuario AS varchar(15) character SET WIN1252) AS usuario, `;
    ssql += ` TABMDFE.dataautorizado `;
    ssql += ` FROM `;
    ssql += ` TABMDFE `;
    ssql += ` INNER JOIN `;
    ssql += ` TABEMP ON TABMDFE.noemp = TABEMP.noemp `;
    ssql += ` INNER JOIN `;
    ssql += ` TABCLI ON TABMDFE.nomot = TABCLI.nocli `;
    ssql += ` WHERE `;
    ssql += ` TABMDFE.status = 'Autorizado o uso do MDF-e' `;
    ssql += ` ORDER BY `;
    ssql += ` TABMDFE.dataautorizado ASC; `;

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

export { mdfesEmAberto };
