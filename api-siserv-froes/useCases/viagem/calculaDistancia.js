import { executeQuery } from "../../config/database.js";

async function calculaDistancia(req, res) {
  try {
    const { emp_lat, emp_long, latitude, longitude } = req.body;

    let ssql = ` select `;
    ssql += ` calcular_distancia.distancia `;
    ssql += ` from calcular_distancia(${emp_lat}, ${emp_long}, ${latitude}, ${longitude}) `;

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

export { calculaDistancia };
