import { executeQuery } from "../../config/database.js";

async function media(req, res) {
  try {
    const year = new Date().getFullYear();
    const month = new Date().getMonth();

    let ssql = ` select `;
    ssql += ` CAST(placa AS varchar(10) character SET WIN1252)placa, `;
    ssql += ` mediareal `;
    // ssql += ` from TORRE_MONITORVEIC_MEDIA(null, '${month}', '${year}') `;
    ssql += ` from TORRE_MONITORVEIC_MEDIA(null, '12', '2022') `;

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

export { media };
