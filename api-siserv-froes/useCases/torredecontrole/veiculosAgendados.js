import { executeQuery } from "../../config/database.js";
import { twoDigitMonthAbrev } from "../../utils/formatDate.js";

async function veiculosAgendados(req, res) {
  try {
    const today = new Date();
    const data = await twoDigitMonthAbrev(today);

    let ssql = ` select `;
    ssql += ` CAST(placa AS varchar(7) character SET WIN1252)placa, `;
    ssql += ` dataagenda, `;
    ssql += ` CAST(descricaoserv AS varchar(100) character SET WIN1252)descricaoserv, `;
    ssql += ` dataprev, `;
    ssql += ` nomanutagend, `;
    ssql += ` CAST(nomfrogru AS varchar(50) character SET WIN1252)nomfrogru, `;
    ssql += ` diasemana, `;
    ssql += ` CAST(nomediasemana AS varchar(20) character SET WIN1252)nomediasemana, `;
    ssql += ` CAST(tipo AS varchar(10) character SET WIN1252)tipo, `;
    ssql += ` semana, `;
    ssql += ` dia, `;
    ssql += ` CAST(tipoagendamento AS varchar(20) character SET WIN1252)tipoagendamento `;
    ssql += ` from frota_disp_agend('${data}') `;
    ssql += ` order by `;
    ssql += ` semana, `;
    ssql += ` dataagenda `;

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

export { veiculosAgendados };
