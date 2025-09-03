import { executeQuery } from "../../config/database.js";

async function atualizarViagem(req, res) {
  try {
    const { noviagem, situacao, motivo } = req.body;

    if (!noviagem) {
      return res
        .status(400)
        .send({ message: "Precisa informar o número da viagem." });
    }

    if (situacao == null || situacao == undefined) {
      return res
        .status(400)
        .send({ message: "Precisa informar o número da situação do app." });
    }

    let ssql = ` update tabviagem set `;
    ssql += ` tabviagem.app_situacao = ${situacao} `;

    if (situacao == 5 || situacao == 4) {
      if (motivo) {
        ssql += `, tabviagem.app_justif_cancelamento = '${motivo}', `;
        ssql += ` tabviagem.cancelar = 'T' `;
      } else {
        return res.status(400).send({
          message: "Se recusado ou cancelado, deve ser informado o motivo.",
        });
      }
    }

    if (situacao == 0) {
      ssql += `, tabviagem.cancelar = 'F' `;
    }

    ssql += ` where tabviagem.noviagem = ${noviagem} `;
    ssql += ` returning tabviagem.noviagem, tabviagem.app_situacao `;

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

export { atualizarViagem };
