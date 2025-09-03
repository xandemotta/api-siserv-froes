import { executeQuery } from "../../config/database.js";

async function gruposFrota(req, res) {
  try {
    let ssql = ` select
      tabfro_gru.nofrogru,
      CAST(nomfrogru AS varchar(50) character SET WIN1252)nomfrogru
      from tabfro_gru
      where tabfro_gru.inativo = 'F' `;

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

export { gruposFrota };
