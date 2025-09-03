import { executeQuery } from "../../config/database.js";

async function enderecarContainer(req, res) {
  const { end_rua, end_bloco, end_nivel, nocontainer } = req.body;

  if (!end_rua) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado um end_rua" });
  }

  if (!end_bloco) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado um end_bloco" });
  }

  if (!end_nivel) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado um end_nivel" });
  }

  if (!nocontainer) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado um nocontainer" });
  }

  try {
    let ssql = ` UPDATE TABCONTAINER `;
    ssql += ` SET TABCONTAINER.end_rua = ?, `;
    ssql += ` TABCONTAINER.end_bloco = ?, `;
    ssql += ` TABCONTAINER.end_nivel = ? `;
    ssql += ` WHERE TABCONTAINER.nocontainer = ? `;
    ssql += ` RETURNING nocontainer `;

    executeQuery(
      ssql,
      [end_rua, end_bloco, end_nivel, nocontainer],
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

export { enderecarContainer };
