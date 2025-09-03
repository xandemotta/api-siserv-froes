import { executeQuery } from "../../config/database.js";

async function salvarChecklist(req, res) {
  const {
    datainiciotarefa,
    dataterminotarefa,
    datachegadaveiculo,
    datasaidaveiculo,
    noosmov,
  } = req.body;

  if (!datainiciotarefa) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado uma DATAINICIOTAREFA" });
  }

  if (!dataterminotarefa) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado uma DATATERMINOTAREFA" });
  }

  if (!datachegadaveiculo) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado uma DATACHEGADAVEICULO" });
  }

  if (!noosmov) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado um NOOSMOV" });
  }

  try {
    let ssql = `update tabos_mov `;
    ssql += ` set tabos_mov.datainiciotarefa = ?, `;
    ssql += ` tabos_mov.dataterminotarefa = ?, `;
    ssql += ` tabos_mov.datachegadaveiculo = ?, `;
    ssql += ` tabos_mov.datasaidaveiculo = ?`;
    ssql += ` where tabos_mov.noosmov = ? `;
    ssql += ` RETURNING noosmov`;

    executeQuery(
      ssql,
      [
        datainiciotarefa,
        dataterminotarefa,
        datachegadaveiculo,
        datasaidaveiculo,
        noosmov,
      ],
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

export { salvarChecklist };
