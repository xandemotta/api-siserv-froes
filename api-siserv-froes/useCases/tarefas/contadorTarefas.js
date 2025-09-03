import { executeQuery } from "../../config/database.js";

async function contadorTarefas(req, res) {
  try {
    const ssql = ` select
  count(tabos_mov.noosmov)noosmov
  from tabos_mov
  left outer join TABOS on TABOS.noosmov = tabos_mov.noosmov
  left outer join tabopos on tabopos.noopos = tabos_mov.noopos
  where TABOS_MOV.NOOSMOV > 0 
  AND tabos_mov.appwms = 'T'
  AND tabopos.tipo = 'ENTRADA'
  AND TABOS.NOOS IS NULL `;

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

export { contadorTarefas };
