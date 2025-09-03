import { executeQuery } from "../../config/database.js";

async function frotaDispOficinaResumido(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` CAST(placa AS varchar(7) character SET WIN1252)placa, `;
    ssql += ` CAST(nomfrogru AS varchar(50) character SET WIN1252)nomfrogru, `;
    ssql += ` CAST(descricao AS varchar(150) character SET WIN1252)descricao, `;
    ssql += ` CAST(oi AS varchar(1) character SET WIN1252)oi, `;
    ssql += ` CAST(oe AS varchar(1) character SET WIN1252)oe, `;
    ssql += ` CAST(tipo AS varchar(20) character SET WIN1252)tipo, `;
    ssql += ` dataprev `;
    ssql += ` from frota_disp_oficina_resumido(null) `;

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

export { frotaDispOficinaResumido };
