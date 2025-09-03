import { executeQuery } from "../../config/database.js";

async function frotaDispReservado(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` CAST(placacav AS varchar(7) character SET WIN1252)placacav, `;
    ssql += ` CAST(status AS varchar(50) character SET WIN1252)status, `;
    ssql += ` nomovtra, `;
    ssql += ` CAST(rota AS varchar(150) character SET WIN1252)rota, `;
    ssql += ` CAST(placacar1 AS varchar(10) character SET WIN1252)placacar1, `;
    ssql += ` CAST(placacar2 AS varchar(10) character SET WIN1252)placacar2, `;
    ssql += ` CAST(nomfrogru AS varchar(50) character SET WIN1252)nomfrogru, `;
    ssql += ` CAST(marca AS varchar(50) character SET WIN1252)marca, `;
    ssql += ` CAST(modelo AS varchar(50) character SET WIN1252)modelo, `;
    ssql += ` CAST(patio AS varchar(10) character SET WIN1252)patio, `;
    ssql += ` CAST(statusfluxoop AS varchar(100) character SET WIN1252)statusfluxoop, `;
    ssql += ` datafin, `;
    ssql += ` datapreventrega, `;
    ssql += ` dataoperacao, `;
    ssql += ` horaoperacao `;
    ssql += ` from frota_disp_reservado(null) `;
    ssql += ` order by 10 desc `;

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

export { frotaDispReservado };
