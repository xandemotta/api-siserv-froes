import { executeQuery } from "../../config/database.js";

async function fluxos(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` tabfluxoop.nofluxoop, `;
    ssql += ` cast(tabfluxoop.descricao as varchar(50) character SET WIN1252)descricao, `;
    ssql += ` cast(tabfluxoop.color_hex as varchar(10) character SET WIN1252)color_hex `;
    ssql += ` from tabfluxoop `;
    ssql += ` where tabfluxoop.descricao <> 'FINALIZADO' `;
    ssql += ` order by tabfluxoop.sequencia asc `;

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

export { fluxos };
