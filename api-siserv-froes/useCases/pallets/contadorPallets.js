import { executeQuery } from "../../config/database.js";

async function contadorPallets(req, res) {
  try {
    let ssql = ` SELECT
    count(tabpallet.nopallet)nopallet
    FROM TABPALLET
    left outer join tabarm on tabarm.noarm = tabpallet.noarm
    left outer join tabpro on tabpro.nopro = tabpallet.itempallet
    left outer join tabos_mov on tabos_mov.noosmov = tabpallet.noosmov_ori
    left outer join tabos on tabos.noosmov = tabos_mov.noosmov
    WHERE TABPALLET.inativo = 'F'
    AND TABPALLET.status = 'P'
    and (tabpallet.concluido = 'F' or tabpallet.concluido is null )
    and tabos.noosmov > 0 `;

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

export { contadorPallets };
