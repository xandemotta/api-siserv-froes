import { executeQuery } from "../../config/database.js";

async function listarVeic(req, res) {
  try {
    const { tipo_veic } = req.body;

    let ssql = ` SELECT `;
    ssql += ` tabfro.placa, `;
    ssql += ` tabfro.tipo, `;
    ssql += ` tabfro.marca, `;
    ssql += ` tabfro.modelo `;
    ssql += ` FROM tabfro `
    ssql += ` WHERE `;
    ssql += ` tabfro.nositveic = 1`;

    if(tipo_veic) {
      ssql += ` AND `
      ssql += ` tabfro.tipo = '${tipo_veic}' `;
    }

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

export { listarVeic };
