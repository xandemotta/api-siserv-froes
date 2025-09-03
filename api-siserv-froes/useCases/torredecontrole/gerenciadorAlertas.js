import { executeQuery } from "../../config/database.js";

async function gerenciadorAlertas(req, res) {
  try {
    let ssql = ` SELECT `;
    ssql += ` CAST(descricao AS varchar(150) character SET WIN1252)descricao, `;
    ssql += ` id, `;
    ssql += ` CAST(tipodocumento AS varchar(100) character SET WIN1252)tipodocumento, `;
    ssql += ` CAST(documento AS varchar(50) character SET WIN1252)documento, `;
    ssql += ` dataemi, `;
    ssql += ` datavcto, `;
    ssql += ` dataref, `;
    ssql += ` CAST(orgao AS varchar(50) character SET WIN1252)orgao, `;
    ssql += ` dataalt, `;
    ssql += ` CAST(usuarioalt AS varchar(15) character SET WIN1252)usuarioalt, `;
    ssql += ` CAST(bloquear AS varchar(1) character SET WIN1252)bloquear, `;
    ssql += ` diasfaltantes, `;
    ssql += ` sepassaram, `;
    ssql += ` percentual, `;
    ssql += ` CAST(identificacao AS varchar(50) character SET WIN1252)identificacao `;
    ssql += ` FROM GERENC_ALERTA(null, null, null, null) `;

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

export { gerenciadorAlertas };
