import { executeQuery } from "../../config/database.js";

async function enderecosRuas(req, res) {
  const { noarm } = req.body;

  if (!noarm) {
    return res.status(400).send({ message: "Precisa ser informado um NOARM" });
  }

  try {
    let ssql = ` SELECT `;
    ssql += ` distinct tabend.linha`;
    ssql += ` from tabend `;
    ssql += ` where noarm = ? `;

    executeQuery(ssql, [noarm], function (err, result) {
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

export { enderecosRuas };
