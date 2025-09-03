import { executeQuery } from "../../config/database.js";

async function programacao(req, res) {
  try {
    let ssql = ` SELECT `;
    ssql += ` DIASEMANA, `;
    ssql += ` CAST(NOMEDIASEMANA AS varchar(20) character SET WIN1252)NOMEDIASEMANA, `;
    ssql += ` SEMANA, `;
    ssql += ` DIA, `;
    ssql += ` QTDEPROGR_DIA, `;
    ssql += ` NOMOVTRA, `;
    ssql += ` CAST(SITUACAOPLACA AS varchar(50) character SET WIN1252)SITUACAOPLACA, `;
    ssql += ` CAST(FLUXOATUAL AS varchar(50) character SET WIN1252)FLUXOATUAL, `;
    ssql += ` CAST(CLIENTE AS varchar(150) character SET WIN1252)CLIENTE, `;
    ssql += ` CAST(ROTA AS varchar(150) character SET WIN1252)ROTA, `;
    ssql += ` DATA, `;
    ssql += ` CAST(HORA AS varchar(10) character SET WIN1252)HORA `;
    ssql += ` FROM torre_programacao(null) `;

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

export { programacao };
