import { executeQuery } from "../../config/database.js";

async function avisoMotoristaProprietario(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` gerenc_alerta.tipodocumento, `;
    ssql += ` gerenc_alerta.descricao, `;
    ssql += ` gerenc_alerta.datavcto, `;
    ssql += ` gerenc_alerta.percentual, `;
    ssql += ` gerenc_alerta.identificacao, `;
    ssql += ` gerenc_alerta.placa, `;
    ssql += ` gerenc_alerta.nocli `;
    ssql += ` from `;
    ssql += ` gerenc_alerta('T', 'F', 'F', 'F') `;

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

export { avisoMotoristaProprietario };
