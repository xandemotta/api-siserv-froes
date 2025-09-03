import { executeQuery } from "../../config/database.js";

async function listarSolicManutImagens(req, res) {
  try {
    const { nosolicmanut } = req.body;

    if(!nosolicmanut) {
      return res.status(400).send({message: "Precisa informar o código da solicitação de manutenção."});
    } 

    let ssql = ` SELECT `;
    ssql += ` tabsolicmanut_imagem.nosolicmanut, `;
    ssql += ` tabsolicmanut_imagem.id, `;
    ssql += ` tabsolicmanut_imagem.imagem, `;
    ssql += ` tabsolicmanut_imagem.datareg, `;
    ssql += ` tabsolicmanut_imagem.usuario `;
    ssql += ` FROM tabsolicmanut_imagem `;
    ssql += ` WHERE tabsolicmanut_imagem.nosolicmanut = ${nosolicmanut} `;
    ssql += ` ORDER BY tabsolicmanut_imagem.id DESC`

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

export { listarSolicManutImagens };
