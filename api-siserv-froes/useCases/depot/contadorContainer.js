import { executeQuery } from "../../config/database.js";

async function contadorContainer(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` count(tabcontainer.nocontainer)nocontainer `;
    ssql += ` from tabcontainer `;
    ssql += ` where tabcontainer.status = 'DI' `;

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

export { contadorContainer };
