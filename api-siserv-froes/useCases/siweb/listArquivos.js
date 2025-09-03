import { executeQuery } from "../../config/database.js";

async function listArquivos(req, res) {
  const { nomovtra } = req.body;

  if (!nomovtra) {
    return res.status(400).send({ message: "Precisa informar o nomovtra." });
  }

  try {
    const ssql = `select portal_pedido_docfiscal.nomearquivo,
        portal_pedido_docfiscal.chave as localcompleto,
        portal_pedido_docfiscal.tipoarquivo as tipo
        from PORTAL_PEDIDO_DOCFISCAL(${nomovtra})`;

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

export { listArquivos };
