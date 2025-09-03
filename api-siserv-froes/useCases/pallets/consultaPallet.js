import { executeQuery } from "../../config/database.js";

async function consultaPallet(req, res) {
  const { nopallet } = req.body;

  if (!nopallet) {
    return res
      .status(400)
      .send({ message: "Precisa ser informado um NOPALLET" });
  }

  try {
    let ssql = ` SELECT `;
    ssql += ` tabpallet.noarm, `;
    ssql += ` tabpallet.bloco, `;
    ssql += ` tabpallet.linha, `;
    ssql += ` tabpallet.nivel, `;
    ssql += ` tabpallet.apto, `;
    ssql += ` tabpallet.skupallet, `;
    ssql += ` tabpallet.datavalidade, `;
    ssql += ` tabpallet.lote, `;
    ssql += ` tabpallet.container, `;
    ssql += ` tabpallet.nopallet, `;
    ssql += ` CAST(tabarm.nomarm AS varchar(50) character SET WIN1252)nomarm, `;
    ssql += ` CAST(tabpallet.status AS varchar(1) character SET WIN1252)status `;
    ssql += ` FROM TABPALLET `;
    ssql += ` left outer join tabarm on tabarm.noarm = tabpallet.noarm `;
    ssql += ` WHERE TABPALLET.inativo = 'F' `;
    ssql += ` AND TABPALLET.nopallet = ? `;

    executeQuery(ssql, [nopallet], function (err, result) {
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

export { consultaPallet };
