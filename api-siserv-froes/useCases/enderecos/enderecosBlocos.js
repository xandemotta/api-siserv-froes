import { executeQuery } from "../../config/database.js";

async function enderecosBlocos(req, res) {
  const { noarm, linha } = req.body;

  if (!noarm) {
    return res.status(400).send({ message: "Precisa ser informado um NOARM" });
  }

  if (!linha) {
    return res.status(400).send({ message: "Precisa ser informado um LINHA" });
  }

  try {
    let ssql = ` SELECT `;
    ssql += ` distinct tabend.bloco`;
    ssql += ` from tabend `;
    ssql += ` where noarm = ? `;
    ssql += ` and linha = ? `;

    executeQuery(ssql, [noarm, linha], function (err, result) {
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

export { enderecosBlocos };
