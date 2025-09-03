import { executeQuery } from "../../config/database.js";

async function preventiva(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` CAST(placa AS varchar(10) character SET WIN1252)placa, `;
    ssql += ` qtdemanutprev `;
    ssql += ` from TORRE_MONITORVEIC_PREV(null) `;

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

export { preventiva };
