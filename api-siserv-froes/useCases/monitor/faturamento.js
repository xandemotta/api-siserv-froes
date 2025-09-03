import { executeQuery } from "../../config/database.js";

async function faturamento(req, res) {
  try {
    const today = new Date();

    const datatual =
      today.getDate() +
      "-" +
      today.toString().substr(4, 3).toLocaleLowerCase() +
      "-" +
      today.getFullYear();

    const diaInicial =
      "01" +
      "-" +
      today.toString().substr(4, 3).toLocaleLowerCase() +
      "-" +
      today.getFullYear();

    let ssql = ` select `;
    ssql += ` CAST(placa AS varchar(10) character SET WIN1252)placa, `;
    ssql += ` vlrfatreal `;
    ssql += ` from TORRE_MONITORVEIC_FAT('${diaInicial}', '${datatual}', null) `;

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

export { faturamento };
