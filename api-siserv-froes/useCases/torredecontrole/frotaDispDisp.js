import { executeQuery } from "../../config/database.js";

async function frotaDispDisp(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` CAST(placa AS varchar(7) character SET WIN1252)placa, `;
    ssql += ` CAST(status AS varchar(50) character SET WIN1252)status, `;
    ssql += ` CAST(tipo AS varchar(20) character SET WIN1252)tipo, `;
    ssql += ` CAST(nomfrogru AS varchar(50) character SET WIN1252)nomfrogru, `;
    ssql += ` CAST(marca AS varchar(50) character SET WIN1252)marca, `;
    ssql += ` CAST(modelo AS varchar(50) character SET WIN1252)modelo, `;
    ssql += ` CAST(patio AS varchar(10) character SET WIN1252)patio, `;
    ssql += ` distancia, `;
    ssql += ` datafin `;
    ssql += ` from frota_disp_disp(null, null) `;
    ssql += ` order by 7 desc `;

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

export { frotaDispDisp };
