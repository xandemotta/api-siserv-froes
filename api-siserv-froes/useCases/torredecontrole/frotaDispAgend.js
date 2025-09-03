import { executeQuery } from "../../config/database.js";

async function frotaDispAgend(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` CAST(placa AS varchar(7) character SET WIN1252)placa, `;
    ssql += ` dataagenda, `;
    ssql += ` dataprev, `;
    ssql += ` nomanutagend, `;
    ssql += ` CAST(nomfrogru AS varchar(50) character SET WIN1252)nomfrogru, `;
    ssql += ` diasemana, `;
    ssql += ` CAST(nomediasemana AS varchar(20) character SET WIN1252)nomediasemana, `;
    ssql += ` CAST(tipo AS varchar(10) character SET WIN1252)tipo, `;
    ssql += ` dia `;
    ssql += ` from frota_disp_agend(null) `;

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

export { frotaDispAgend };
