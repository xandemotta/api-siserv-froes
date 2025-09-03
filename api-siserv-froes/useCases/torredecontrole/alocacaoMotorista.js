import { executeQuery } from "../../config/database.js";

async function alocacaoMotorista(req, res) {
  try {
    let ssql = ` SELECT `;
    ssql += ` CAST(PLACA AS varchar(10) character SET WIN1252)PLACA, `;
    ssql += ` CAST(PLACACAR1 AS varchar(10) character SET WIN1252)PLACACAR1, `;
    ssql += ` CAST(PLACACAR2 AS varchar(10) character SET WIN1252)PLACACAR2, `;
    ssql += ` CAST(MOTORISTA AS varchar(150) character SET WIN1252)MOTORISTA, `;
    ssql += ` CAST(STATUS AS varchar(50) character SET WIN1252)STATUS, `;
    ssql += ` CAST(ULTIMALOC AS varchar(100) character SET WIN1252)ULTIMALOC, `;
    ssql += ` CAST(NOMFROGRU AS varchar(50) character SET WIN1252)NOMFROGRU `;
    ssql += ` FROM torre_alocacao_mot `;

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

export { alocacaoMotorista };
