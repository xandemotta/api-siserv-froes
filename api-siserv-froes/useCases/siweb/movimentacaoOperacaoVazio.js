import { executeQuery } from "../../config/database.js";

async function movimentacaoOperacaoVazio(req, res) {
  const { id } = req.body;

  if (!id) {
    return res
      .status(400)
      .send({ message: "Precisa informar o ID da operação vazio." });
  }

  try {
    const ssql = `select tabopvazio_mov.*, mot.nomcli motorista
    from tabopvazio_mov
    left outer join tabcli mot on mot.nocli = tabopvazio_mov.nomot
    where tabopvazio_mov.noopvazio = ${id}
    order by tabopvazio_mov.item desc`;

    executeQuery(ssql, [], (err, result) => {
      if (err) {
        console.error("Database error:", err);
        res.status(500).json(err);
      } else {
        res.status(200).json(result);
      }
    });
  } catch (error) {
    res.sendStatus(500);
  }
}

export { movimentacaoOperacaoVazio };
