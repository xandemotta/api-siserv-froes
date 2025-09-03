import { executeQuery } from "../../config/database.js";

async function listFollows(req, res) {
  const { nomovtra } = req.body;

  if (!nomovtra) {
    return res.status(400).send({ message: "Precisa informar o nomovtra." });
  }

  try {
    const ssql = `select tabfallow.status as nomearquivo, '' as localcompleto, 'STATUS' as tipo
        from tabfallow
        where tabfallow.nomovtra = ${nomovtra}
        order by tabfallow.data desc`;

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

export { listFollows };
