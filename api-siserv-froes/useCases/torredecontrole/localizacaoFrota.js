import { executeQuery } from "../../config/database.js";

async function localizacaoFrota(req, res) {
  try {
    let ssql = ` select * from frota_localizacao(null) `;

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

export { localizacaoFrota };
