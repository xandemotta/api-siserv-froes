import { executeQuery } from "../../config/database.js";

async function verificarFotosChecklist(req, res) {
  const { noosmov } = req.body;

  if (!noosmov) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado um NOOSMOV" });
  }

  try {
    let ssql = ` select `;
    ssql += ` CAST(NOMCHECKLISTWMS AS varchar(50) character SET WIN1252)NOMCHECKLISTWMS, `;
    ssql += ` NOCHECKLISTWMS, `;
    ssql += ` QTDEIMAGENS `;
    ssql += ` from wms_imagem_entrada(?) `;

    executeQuery(ssql, [noosmov], function (err, result) {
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

export { verificarFotosChecklist };
