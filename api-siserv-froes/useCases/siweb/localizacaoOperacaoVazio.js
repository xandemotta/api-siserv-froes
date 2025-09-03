import { executeQuery } from "../../config/database.js";

async function localizacaoOperacaoVazio(req, res) {
  const { id } = req.body;

  if (!id) {
    return res
      .status(400)
      .send({ message: "Precisa informar o ID da operação vazio." });
  }

  try {
    const ssql = `SELECT 
        tv.NOOPVAZIO,
        tv.ITEM,
        tv.PLACACAV,
        tv.DATAREG,
        tv.DATAALT,
        tv.NOMOT,
        tv.USUARIO,
        tv.STATUS,
        tg.NOOPVAZIO as NOOPVAZIO1,
        tg.ITEM as ITEM1,
        tg.DATAREG as DATAREG1,
        tg.PLACACAV as PLACACAV1,
        tg.DATAPOSICAO,
        tg.LATITUDE,
        tg.LONGITUDE,
        tg.NOCLI,
        tg.STATUS as STATUS1,
        tg.VELOCIDADE,
        tg.ORIENTACAO
    FROM TABOPVAZIO_VEIC tv
    LEFT JOIN (
        SELECT tg1.*
        FROM TABOPVAZIO_GPS tg1
        WHERE tg1.NOOPVAZIO = ${id}
        AND tg1.LATITUDE IS NOT NULL
        AND tg1.LONGITUDE IS NOT NULL
        AND tg1.DATAREG = (
            SELECT MAX(tg2.DATAREG)
            FROM TABOPVAZIO_GPS tg2
            WHERE tg2.PLACACAV = tg1.PLACACAV
            AND tg2.NOOPVAZIO = ${id}
            AND tg2.LATITUDE IS NOT NULL
            AND tg2.LONGITUDE IS NOT NULL
        )
    ) tg ON tv.PLACACAV = tg.PLACACAV AND tv.NOOPVAZIO = tg.NOOPVAZIO
    WHERE tv.NOOPVAZIO = ${id}`;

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

export { localizacaoOperacaoVazio };
