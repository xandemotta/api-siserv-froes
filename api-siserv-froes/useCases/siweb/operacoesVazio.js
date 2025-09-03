import { executeQuery } from "../../config/database.js";

async function operacoesVazio(req, res) {
  const { dataini, datafin, cgccli } = req.body;

  if (!dataini || !datafin) {
    return res
      .status(400)
      .send({ message: "Precisa informar dataini e datafin." });
  }

  try {
    let ssql = `select tabopvazio.*, tabtipfre.nomtipfre, tabtipcarga.nomtipcarga, tabcli.nomcli, tabemp.nfaemp,
          (select count(*) from tabopvazio_mov where tabopvazio_mov.noopvazio = tabopvazio.noopvazio) as qtd_movimentacoes
          from tabopvazio
          left outer join tabtipfre on tabtipfre.notipfre = tabopvazio.notipfre
          left outer join tabtipcarga on tabtipcarga.notipcarga = tabopvazio.notipcarga
          left outer join tabcli on tabcli.nocli = tabopvazio.nocli
          left outer join tabemp on tabemp.noemp = tabopvazio.noemp
          where tabopvazio.datareg BETWEEN '${dataini}' AND '${datafin}' `;

    if (cgccli) {
      ssql += ` AND tabcli.nocli IN (SELECT NOCLI FROM tabcli WHERE CGCCLI = '${cgccli}' OR NOREDE = (SELECT NOREDE FROM tabcli WHERE CGCCLI = '${cgccli}' AND NOREDE IS NOT NULL)) `;
    }

    ssql += ` order by tabopvazio.noopvazio desc `;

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

export { operacoesVazio };
