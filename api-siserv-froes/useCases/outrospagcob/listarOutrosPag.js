import { executeQuery } from "../../config/database.js";

async function listarOutrosPags(req, res) {
  try {
    var { datareg_ini, datareg_fin, dataop_ini, dataop_fin, autorizado } =
      req.body;

    if (!datareg_ini && !datareg_fin && !dataop_ini && !dataop_fin) {
      return res.status(400).send({
        message:
          "Obrigatório informar data inicial e final de operação ou de registro.",
      });
    }

    if (datareg_ini && datareg_fin && dataop_ini && dataop_fin) {
      return res.status(400).send({
        message:
          "Informe apenas data inicial e final de operação OU de registro.",
      });
    }

    if (datareg_fin && !datareg_ini) {
      return res.status(400).send({
        message: "Obrigatório informar data inicial e final de registro.",
      });
    }

    if (datareg_ini && !datareg_fin) {
      return res.status(400).send({
        message: "Obrigatório informar data inicial e final de registro.",
      });
    }

    if (dataop_fin && !dataop_ini) {
      return res.status(400).send({
        message: "Obrigatório informar data inicial e final de operação.",
      });
    }

    if (dataop_ini && !dataop_fin) {
      return res.status(400).send({
        message: "Obrigatório informar data inicial e final de operação.",
      });
    }

    if (autorizado == "F") {
      autorizado = ` 'F' OR tabmovtra_pg.autorizado is null `;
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
    ssql += ` TABMOVTRA_PG.item, `;
    ssql += ` TABMOVTRA_PG.nomovtra, `;
    ssql += ` TABMOVTRA_PG.datareg, `;
    ssql += ` TABMOVTRA_PG.dataoperacao, `;
    ssql += ` TABMOVTRA_PG.motivoestorno, `;
    ssql += ` TABMOVTRA.container, `;
    ssql += ` TABSER.nomser, `;
    ssql += ` TABMOVTRA_PG.total, `;
    ssql += ` GERENC_DOCFISCAL.documento, `;
    ssql += ` TABMOVTRA_PG.autorizado, `;
    ssql += ` TABMOVTRA_PG.dataaut, `;
    ssql += ` TABMOVTRA_PG.usuario, `;
    ssql += ` TABMOVTRA_PG.obs `;
    ssql += ` from TABMOVTRA_PG `;
    ssql += ` left outer join TABMOVTRA on TABMOVTRA.nomovtra = TABMOVTRA_PG.nomovtra `;
    ssql += ` left outer join TABSER on TABSER.noser = TABMOVTRA_PG.noser `;
    ssql += ` left outer join GERENC_DOCFISCAL on GERENC_DOCFISCAL.nomovtra = TABMOVTRA_PG.nomovtra `;
    ssql += ` where item > 0 `;

    if (datareg_ini && datareg_fin) {
      ssql += ` AND TABMOVTRA_PG.datareg `;
      ssql += ` between '${datareg_ini}' AND '${datareg_fin}' `;
    }

    if (dataop_ini && dataop_fin) {
      ssql += ` AND TABMOVTRA_PG.dataoperacao `;
      ssql += ` between '${dataop_ini}' AND '${dataop_fin}' `;
    }

    if (autorizado) {
      ssql += ` AND TABMOVTRA_PG.autorizado `;
      ssql += ` = ${autorizado} `;
    }

    ssql += ` ORDER BY TABMOVTRA_PG.nomovtra DESC `;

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

export { listarOutrosPags };
