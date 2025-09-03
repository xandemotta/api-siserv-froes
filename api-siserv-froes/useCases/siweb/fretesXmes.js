import { executeQuery } from "../../config/database.js";

async function fretesXmes(req, res) {
  const { cgccli, dataini, datafin } = req.body;

  if(!cgccli) {
    return res.status(400).send({message: "Precisa informar o CNPJ do cliente."});
  }

  try {
    let ssql = ` select `;
      ssql += ` EXTRACT(YEAR FROM tabmovtra.data) AS ano, `;
      ssql += ` EXTRACT(MONTH FROM tabmovtra.data) AS mes, `;
      ssql += ` COUNT(tabmovtra.nomovtra) AS fretes `;
      ssql += ` FROM `;
      ssql += ` tabmovtra `;
      ssql += ` WHERE tabmovtra.nomovtra > 0`;

    if (dataini && datafin) {
      ssql += ` AND tabmovtra.data `;
      ssql += ` between '${dataini}' AND '${datafin}' `;
    }

    if (datafin && !dataini) {
      ssql += ` AND tabmovtra.data `;
      ssql += ` <= '${datafin}' `;
    }

    if (dataini && !datafin) {
      ssql += ` AND tabmovtra.data `;
      ssql += ` >= '${dataini}' `;
    }

      ssql += ` AND (TABMOVTRA.CANCELADO = 'F' OR TABMOVTRA.CANCELADO IS NULL) `;
      ssql += ` AND tabmovtra.nocli IN (SELECT NOCLI FROM tabcli WHERE CGCCLI = '${cgccli}' OR NOREDE = (SELECT NOREDE FROM tabcli WHERE CGCCLI = '${cgccli}' AND NOREDE IS NOT NULL)) `;
      ssql += ` GROUP BY `;
      ssql += ` EXTRACT(YEAR FROM tabmovtra.data), EXTRACT(MONTH FROM tabmovtra.data) `;
      ssql += ` ORDER BY `;
      ssql += ` ano, `;
      ssql += ` mes `;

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

export { fretesXmes };
