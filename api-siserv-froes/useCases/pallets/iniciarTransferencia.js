import { executeQuery } from "../../config/database.js";

async function iniciarTransferencia(req, res) {
  const { nopallet } = req.body;

  if (!nopallet) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado um NOPALLET" });
  }

  try {
    let ssql = " UPDATE TABPALLET ";
    ssql += " SET TABPALLET.noarm = null, ";
    ssql += " TABPALLET.bloco = null, ";
    ssql += " TABPALLET.linha = null, ";
    ssql += " TABPALLET.nivel = null, ";
    ssql += " TABPALLET.apto = null, ";
    ssql += " TABPALLET.status = 'T' ";
    ssql += " WHERE TABPALLET.nopallet = ? ";
    ssql += " RETURNING nopallet ";

    executeQuery(ssql, [nopallet], function (err, result) {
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

export { iniciarTransferencia };
