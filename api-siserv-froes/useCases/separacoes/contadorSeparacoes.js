import { executeQuery } from "../../config/database.js";

async function contadorSeparacoes(req, res) {
  try {
    let ssql = ` select count(TABSEPARA.nosepara)nosepara
    from TABSEPARA
    where tabsepara.concluido is null `;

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

export { contadorSeparacoes };
