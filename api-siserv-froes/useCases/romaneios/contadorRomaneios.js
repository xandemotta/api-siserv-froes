import { executeQuery } from "../../config/database.js";

async function contadorRomaneios(req, res) {
  try {
    let ssql = " select ";
    ssql += " count(noosmovtransp)noosmovtransp ";
    ssql += " from wms_listaromaneio";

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

export { contadorRomaneios };
