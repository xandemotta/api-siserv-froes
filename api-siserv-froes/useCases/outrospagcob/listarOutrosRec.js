import { executeQuery } from "../../config/database.js";

async function listarOutrosRec(req, res) {
  try {
    var { datareg_ini, datareg_fin, autorizado } = req.body;

    if (!datareg_ini || !datareg_fin) {
      return res
        .status(400)
        .send({ message: "Obrigatório informar data inicial e final." });
    }

    if (autorizado == "F") {
      autorizado = ` 'F' OR tabmovtra_rec.autorizado is null `;
    }

    if (autorizado == "T") {
      autorizado = ` 'T' `;
    }

    if (autorizado == null || autorizado == "") {
      return res
        .status(400)
        .send({ message: "Obrigatório informar status de autorizado" });
    }

    let ssql = ` select `;
    ssql += ` item, `;
    ssql += ` nomovtra, `;
    ssql += ` datareg, `;
    ssql += ` (select container from tabmovtra where nomovtra = tabmovtra_rec.nomovtra), `;
    ssql += ` (select first 1 nomser from tabser where noser = tabmovtra_rec.noser), `;
    ssql += ` total, `;
    ssql += ` autorizado, `;
    ssql += ` usuario, `;
    ssql += ` obs `;
    ssql += ` from tabmovtra_rec `;
    ssql += ` where item > 0`;

    if (datareg_ini && datareg_fin) {
      ssql += ` AND tabmovtra_rec.datareg `;
      ssql += ` between '${datareg_ini}' AND '${datareg_fin}' `;
    }

    if (autorizado) {
      ssql += ` AND tabmovtra_rec.autorizado `;
      ssql += ` = ${autorizado} `;
    }

    ssql += ` ORDER BY tabmovtra_rec.nomovtra DESC `;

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

export { listarOutrosRec };
