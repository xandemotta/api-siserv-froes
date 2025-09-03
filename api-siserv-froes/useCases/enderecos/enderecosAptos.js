import { executeQuery } from "../../config/database.js";

async function enderecosAptos(req, res) {
  const { noarm, linha, bloco, nivel } = req.body;

  if (!noarm) {
    return res.status(400).send({ message: "Precisa ser informado um NOARM" });
  }

  if (!linha) {
    return res.status(400).send({ message: "Precisa ser informado um LINHA" });
  }

  if (!bloco) {
    return res.status(400).send({ message: "Precisa ser informado um BLOCO" });
  }

  if (!nivel) {
    return res.status(400).send({ message: "Precisa ser informado um NIVEL" });
  }

  try {
    let ssql = ` SELECT `;
    ssql += ` distinct tabend.apto`;
    ssql += ` from tabend `;
    ssql += ` where noarm = ? `;
    ssql += ` and linha = ? `;
    ssql += ` and bloco = ? `;
    ssql += ` and nivel = ? `;

    executeQuery(ssql, [noarm, linha, bloco, nivel], function (err, result) {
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

export { enderecosAptos };
