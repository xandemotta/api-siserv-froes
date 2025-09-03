import { executeQuery } from "../../config/database.js";

async function programacaoDoDia(req, res) {
  try {
    const { dataOperacao } = req.body; //deve ser YYYY-MM-DD

    let ssql = ` select `;
    ssql += ` id, `;
    ssql += ` CAST(tipo AS varchar(20) character SET WIN1252)tipo, `;
    ssql += ` CAST(docfiscal AS varchar(1000) character SET WIN1252)docfiscal, `;
    ssql += ` CAST(rota AS varchar(150) character SET WIN1252)rota, `;
    ssql += ` CAST(cliente AS varchar(100) character SET WIN1252)cliente, `;
    ssql += ` dataprevisao, `;
    ssql += ` CAST(motorista AS varchar(100) character SET WIN1252)motorista, `;
    ssql += ` CAST(placacav AS varchar(7) character SET WIN1252)placacav, `;
    ssql += ` CAST(vinculoveiculo AS varchar(40) character SET WIN1252)vinculoveiculo, `;
    ssql += ` CAST(placacarreta1 AS varchar(7) character SET WIN1252)placacarreta1, `;
    ssql += ` CAST(placacarreta2 AS varchar(7) character SET WIN1252)placacarreta2, `;
    ssql += ` dataoperacao, `;
    ssql += ` alertapreventivo, `;
    ssql += ` CAST(statusfre AS varchar(50) character SET WIN1252)statusfre, `;
    ssql += ` CAST(tipomercadoria AS varchar(120) character SET WIN1252)tipomercadoria, `;
    // ssql += ` CAST(previsao_real AS varchar(100) character SET WIN1252)previsao_real, `;
    // ssql += ` km_previsto, `;
    ssql += ` CAST(localentrega AS varchar(120) character SET WIN1252)localentrega, `;
    ssql += ` CAST(horaoperacao AS varchar(5) character SET WIN1252)horaoperacao, `;
    ssql += ` CAST(descricao AS varchar(50) character SET WIN1252)descricao `;
    // ssql += ` from torre_agenda ("${dataoperacao}") `;
    ssql += ` from torre_agenda `;
    ssql += ` where dataoperacao >= ? `;

    executeQuery(ssql, [dataOperacao], function (err, result) {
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

export { programacaoDoDia };
