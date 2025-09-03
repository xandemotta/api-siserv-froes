import { executeQuery } from "../../config/database.js";

async function mapaArmazem(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` CAST(nomarm AS varchar(50) character SET WIN1252)nomarm, `;
    ssql += ` CAST(linha AS varchar(10) character SET WIN1252)linha, `;
    ssql += ` CAST(bloco AS varchar(10) character SET WIN1252)bloco, `;
    ssql += ` CAST(nivel AS varchar(10) character SET WIN1252)nivel, `;
    ssql += ` CAST(apto AS varchar(10) character SET WIN1252)apto, `;
    ssql += ` qtde, `;
    ssql += ` qtdeatual, `;
    ssql += ` pesobrutoatual, `;
    ssql += ` nopallet, `;
    ssql += ` datavalidade, `;
    ssql += ` CAST(lote AS varchar(10) character SET WIN1252)lote, `;
    ssql += ` CAST(produto AS varchar(120) character SET WIN1252)produto, `;
    ssql += ` CAST(statuspallet AS varchar(10) character SET WIN1252)statuspallet `;
    ssql += ` from wms_listaenderecos(null) `;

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

export { mapaArmazem };
