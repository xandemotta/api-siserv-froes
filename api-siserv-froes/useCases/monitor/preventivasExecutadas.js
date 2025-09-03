import { executeQuery } from "../../config/database.js";

async function preventivasExecutadas(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` CAST(placa AS varchar(10) character SET WIN1252)placa, `;
    ssql += ` datareg, `;
    ssql += ` km, `;
    ssql += ` notipmanutprev, `;
    ssql += ` CAST(nomtipmanutprev AS varchar(50) character SET WIN1252)nomtipmanutprev, `;
    ssql += ` CAST(nomfrogru AS varchar(50) character SET WIN1252)nomfrogru `;
    ssql += ` from TORRE_PREVENTIVAS_REAL `;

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

export { preventivasExecutadas };
