import { executeQuery } from "../../config/database.js";

async function listaImagemChecklist(req, res) {
  const { noosmov } = req.body;

  if (!noosmov) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado um NOOSMOV" });
  }

  try {
    let ssql = ` select item, noosmov, nochecklistwms, link from tabos_mov_checklist_imagem where noosmov = ? `;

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

export { listaImagemChecklist };
