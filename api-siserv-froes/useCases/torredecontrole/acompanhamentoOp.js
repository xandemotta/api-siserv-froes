import { executeQuery } from "../../config/database.js";

async function acompOperacoes(req, res) {
  try {
    let ssql = ` SELECT `;
    ssql += ` ID, `;
    ssql += ` CAST(TIPO AS varchar(20) character SET WIN1252)TIPO, `;
    ssql += ` CAST(PEDIDOS AS varchar(200) character SET WIN1252)PEDIDOS, `;
    ssql += ` CAST(DOCFISCAL AS varchar(200) character SET WIN1252)DOCFISCAL, `;
    ssql += ` CAST(ROTA AS varchar(150) character SET WIN1252)ROTA, `;
    ssql += ` CAST(CLIENTE AS varchar(100) character SET WIN1252)CLIENTE, `;
    ssql += ` DATAPREVISAO, `;
    ssql += ` CAST(MOTORISTA AS varchar(100) character SET WIN1252)MOTORISTA, `;
    ssql += ` CAST(PLACACAV AS varchar(7) character SET WIN1252)PLACACAV, `;
    ssql += ` CAST(VINCULOVEICULO AS varchar(40) character SET WIN1252)VINCULOVEICULO, `;
    ssql += ` CAST(PLACACARRETA1 AS varchar(7) character SET WIN1252)PLACACARRETA1, `;
    ssql += ` CAST(PLACACARRETA2 AS varchar(7) character SET WIN1252)PLACACARRETA2, `;
    ssql += ` DATAOPERACAO, `;
    ssql += ` DATAENTREGUE, `;
    ssql += ` CAST(TIPOMERCADORIA AS varchar(120) character SET WIN1252)TIPOMERCADORIA, `;
    ssql += ` CAST(HORAOPERACAO AS varchar(5) character SET WIN1252)HORAOPERACAO, `;
    ssql += ` CAST(GRUPOFROTA AS varchar(50) character SET WIN1252)GRUPOFROTA, `;
    ssql += ` CAST(DOCCLIENTE AS varchar(200) character SET WIN1252)DOCCLIENTE, `;
    ssql += ` CAST(STATUS AS varchar(50) character SET WIN1252)STATUS, `;
    ssql += ` ALERTAPREVENTIVO, `;
    ssql += ` CAST(PROCESSO AS varchar(50) character SET WIN1252)PROCESSO, `;
    ssql += ` PESOCARGA, `;
    ssql += ` VOLUMECARGA, `;
    ssql += ` CAST(TIPOVEICULO AS varchar(50) character SET WIN1252)TIPOVEICULO, `;
    ssql += ` CAST(INDICADORATRASO AS varchar(50) character SET WIN1252)INDICADORATRASO, `;
    ssql += ` CAST(INDICADORCOMPR AS varchar(50) character SET WIN1252)INDICADORCOMPR `;
    // ssql += ` FROM torre_acompanhamento(null) `;
    ssql += ` FROM torre_acompanhamento `;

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

export { acompOperacoes };
