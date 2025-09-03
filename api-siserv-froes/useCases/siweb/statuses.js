import { executeQuery } from "../../config/database.js";

async function statuses(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` nostatusfre, `;
    ssql += ` nomstatusfre `;
    ssql += ` from tabstatusfre `;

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

export { statuses };

// import { executeQueryPromise } from "../../config/native-database";

// async function statuses(req, res) {
//   try {
//     let ssql = `SELECT nostatusfre, nomstatusfre FROM tabstatusfre`;

//     // Usando a mesma interface com callback
//     // executeQuery(ssql, [], (err, result) => {
//     //   if (err) {
//     //     console.error('Erro na query:', err);
//     //     res.status(500).json({ error: err.message });
//     //   } else {
//     //     res.status(200).json(result);
//     //   }
//     // });

//     // Alternativa com Promise (se preferir)
//     const result = await executeQueryPromise(ssql, []);

//     res.status(200).json(result);
//   } catch (error) {
//     console.error("Erro no endpoint:", error);
//     res.status(500).json({ error: error.message });
//   }
// }

// export { statuses };
