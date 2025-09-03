import { executeQuery } from "../../config/database.js";

async function listarDatasChecklist(req, res) {
  const { noosmov } = req.body;

  if (!noosmov) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado um NOOSMOV" });
  }

  try {
    let ssql = `select `;
    ssql += ` tabos_mov.datainiciotarefa, `;
    ssql += ` tabos_mov.dataterminotarefa, `;
    ssql += ` tabos_mov.datachegadaveiculo, `;
    ssql += ` tabos_mov.datasaidaveiculo`;
    ssql += ` from tabos_mov `;
    ssql += ` where tabos_mov.noosmov = ? `;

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

export { listarDatasChecklist };
