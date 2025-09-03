import { executeQuery } from "../../config/database.js";

async function enderecosArmazem(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` distinct `;
    ssql += ` noarm, `;
    ssql += ` CAST(linha AS varchar(10) character SET WIN1252)linha `;
    // ssql += ` CAST(bloco AS varchar(10) character SET WIN1252)bloco `;
    // ssql += ` CAST(nivel AS varchar(10) character SET WIN1252)nivel, `;
    // ssql += ` CAST(apto AS varchar(10) character SET WIN1252)apto `;
    ssql += ` from tabend `;
    ssql += ` order by 2 `;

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

export { enderecosArmazem };
