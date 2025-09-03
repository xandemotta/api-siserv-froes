import { executeQuery } from "../../config/database.js";

async function veiculos(req, res) {
  try {
    const year = new Date().getFullYear();
    const month = new Date().getMonth();

    let ssql = ` select `;
    ssql += ` CAST(placa AS varchar(10) character SET WIN1252)placa, `;
    ssql += ` CAST(tipo AS varchar(20) character SET WIN1252)tipo, `;
    ssql += ` CAST(descrveic AS varchar(50) character SET WIN1252)descrveic, `;
    ssql += ` nofrogru, `;
    ssql += ` CAST(grupofrota AS varchar(50) character SET WIN1252)grupofrota, `;
    ssql += ` vlrfatprev, `;
    ssql += ` vlrdespprev, `;
    ssql += ` mediaprev `;
    ssql += ` from TORRE_MONITORVEIC('${month}', '${year}', null, null) `;
    ssql += ` order by tipo desc `;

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

export { veiculos };
