import { executeQuery } from "../../config/database.js";

async function listComprovantes(req, res) {
  const { nomovtra } = req.body;

  if (!nomovtra) {
    return res.status(400).send({ message: "Precisa informar o nomovtra." });
  }

  try {
    const ssql = `select tabcomprovante.nomearquivo, tabcomprovante.localcompleto, 'COMPROVANTE' as tipo
      from tabcomprovante
      where tabcomprovante.nomovtra = ${nomovtra}`;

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

export { listComprovantes };
