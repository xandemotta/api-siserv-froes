import { executeQuery } from "../../config/database.js";

async function verificaEndereco(req, res) {
  const { noarm, rua, bloco, nivel, apto } = req.body;

  if (!noarm) {
    return res.status(400).send({ message: "Precisa ser informado um NOARM" });
  }

  if (!rua) {
    return res.status(400).send({ message: "Precisa ser informado uma RUA" });
  }

  if (!bloco) {
    return res.status(400).send({ message: "Precisa ser informado um BLOCO" });
  }

  if (!nivel) {
    return res.status(400).send({ message: "Precisa ser informado um NIVEL" });
  }

  if (!apto) {
    return res.status(400).send({ message: "Precisa ser informado um APTO" });
  }

  try {
    let ssql = ` select `;
    ssql += ` wms_verifica_endereco.noarm, `;
    ssql += ` wms_verifica_endereco.inativo `;
    ssql += ` from wms_verifica_endereco(?, ?, ?, ?, ?) `;

    executeQuery(
      ssql,
      [noarm, rua, bloco, nivel, apto],
      function (err, result) {
        if (err) {
          res.status(500).json(err);
        } else {
          res.status(200).json(result);
        }
      }
    );
  } catch (error) {
    res.sendStatus(500);
  }
}

export { verificaEndereco };
