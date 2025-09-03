import { executeQuery } from "../../config/database.js";

async function documentosNaoFaturados(req, res) {
  try {
    let ssql = ` SELECT `;
    ssql += ` documento, `;
    ssql += ` cast(tipodocumento as varchar(10) character SET WIN1252)tipodocumento, `;
    ssql += ` cast(tomador as varchar(120) character SET WIN1252)tomador, `;
    ssql += ` cast(nfaemp as varchar(100) character SET WIN1252)nfaemp, `;
    ssql += ` cast(processo as varchar(500) character SET WIN1252)processo, `;
    ssql += ` cast(nomtipfre as varchar(50) character SET WIN1252)nomtipfre, `;
    ssql += ` cast(nomovtra as varchar(500) character SET WIN1252)nomovtra, `;
    ssql += ` total, `;
    ssql += ` dataemi, `;
    ssql += ` cast(placacav as varchar(7) character SET WIN1252)placacav, `;
    ssql += ` cast(statusoperacao as varchar(100) character SET WIN1252)statusoperacao, `;
    ssql += ` cast(nomtip as varchar(50) character SET WIN1252)nomtip `;
    ssql += ` FROM `;
    ssql += ` receber_pendente `;
    ssql += ` ORDER BY `;
    ssql += ` dataemi asc `;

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

export { documentosNaoFaturados };
