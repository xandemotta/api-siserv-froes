import { executeQuery } from "../../config/database.js";

async function calendario(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` diasemana, `;
    ssql += ` diasemanames, `;
    ssql += ` dia, `;
    ssql += ` qtdeagend_dia `;
    ssql += ` from calendario `;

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

export { calendario };
