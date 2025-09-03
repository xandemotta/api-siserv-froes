import { executeQuery } from "../../config/database.js";

async function inserirImagemChecklist(req, res) {
  const { noosmov, nochecklistwms, link } = req.body;

  if (!noosmov) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado um NOOSMOV" });
  }

  if (!nochecklistwms) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado um NOCHECKLISTWMS" });
  }

  if (!link) {
    return res.status(400).send({ message: "Precisa ser informado um LINK" });
  }

  try {
    let ssql = ` INSERT into tabos_mov_checklist_imagem `;
    ssql += ` (noosmov, nochecklistwms, link) `;
    ssql += ` values `;
    ssql += ` ( ?, ?, ? ) `;
    ssql += ` RETURNING noosmov, nochecklistwms, link `;

    executeQuery(ssql, [noosmov, nochecklistwms, link], function (err, result) {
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

export { inserirImagemChecklist };
