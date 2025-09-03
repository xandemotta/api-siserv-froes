import { executeQuery } from "../../config/database.js";

async function validarEndereco(req, res) {
  const { noarm, rua, bloco, nivel, apto } = req.body;
  if (!noarm || !rua || !bloco || !nivel || !apto) {
    return res
      .status(400)
      .send({ message: "Obrigatório informar armazém e o endereçamento." });
  }
  try {
    let ssql = ` select `;
    ssql += ` cast(wms_valida_endereco.qtde as varchar(20) character set WIN1252)qtde, `;
    ssql += ` cast(wms_valida_endereco.avisar as varchar(20) character set WIN1252)avisar, `;
    ssql += ` cast(wms_valida_endereco.bloquear as varchar(20) character set WIN1252)bloquear `;
    ssql += ` from wms_valida_endereco(${noarm}, ${rua}, '${bloco}', '${nivel}', '${apto}') `;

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

export { validarEndereco };
