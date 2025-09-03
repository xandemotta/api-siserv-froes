import { executeQuery } from "../../config/database.js";
import { dateAndTime, dateFirebird } from "../../utils/formatDate.js";

async function inserirManutPneu(req, res) {
  try {
    const {
      nopneu,
      calibragem,
      km,
      placa,
      usuario,
      valor,
      valor2,
      valor3,
      valor4,
    } = req.body;

    if (!nopneu) {
      return res.status(400).send({ message: "Precisa informar o nopneu." });
    }

    if (!calibragem) {
      return res
        .status(400)
        .send({ message: "Precisa informar a calibragem." });
    }

    if (!valor || !valor2 || !valor3 || !valor4) {
      return res
        .status(400)
        .send({ message: "Precisa informar todos os valores do sulco." });
    }

    if (!usuario) {
      return res.status(400).send({ message: "Precisa informar o usuário." });
    }

    let data = new Date();
    let dataAtual = await dateFirebird(data);

    let ssql = ` INSERT INTO tabmanut_pneu `;
    ssql += ` ( `;
    ssql += ` tabmanut_pneu.nomanutpneu, `;
    ssql += ` tabmanut_pneu.dataalt, `;
    ssql += ` tabmanut_pneu.datareg, `;
    ssql += ` tabmanut_pneu.usuario, `;
    ssql += ` tabmanut_pneu.calibragem, `;
    // ssql += ` tabmanut_pneu.valor, `;
    // ssql += ` tabmanut_pneu.valor2, `;
    // ssql += ` tabmanut_pneu.valor3, `;
    // ssql += ` tabmanut_pneu.valor4, `;
    if (placa !== undefined) {
      ssql += ` tabmanut_pneu.placa, `;
    }
    if (km !== undefined) {
      ssql += ` tabmanut_pneu.km, `;
    }
    ssql += ` tabmanut_pneu.nopneu `;
    ssql += ` ) `;
    ssql += ` VALUES `;
    ssql += ` ( `;
    ssql += ` (SELECT COALESCE(MAX(T1.nomanutpneu),0)+1 FROM tabmanut_pneu T1 where T1.nopneu = ${nopneu}), `;
    ssql += ` '${dataAtual}', `;
    ssql += ` '${dataAtual}', `;
    ssql += ` '${usuario}',`;
    ssql += ` ${calibragem}, `;
    // ssql += ` ${valor}, `;
    // ssql += ` ${valor2}, `;
    // ssql += ` ${valor3}, `;
    // ssql += ` ${valor4}, `;

    if (placa !== undefined) {
      ssql += ` '${placa}',`;
    }
    if (km !== undefined) {
      ssql += ` ${km},`;
    }

    ssql += ` ${nopneu}`;
    ssql += ` ) `;
    ssql += ` returning `;
    ssql += ` tabmanut_pneu.nomanutpneu, `;
    ssql += ` tabmanut_pneu.sulco, `;
    ssql += ` tabmanut_pneu.calibragem, `;
    ssql += ` tabmanut_pneu.nopneu, `;
    ssql += ` tabmanut_pneu.placa `;

    executeQuery(ssql, [], function (err, manutResult) {
      if (err) {
        res.status(500).json(err);
      } else {
        let ssql1 = ` INSERT INTO tabpneu_sulco `;
        ssql1 += ` ( `;
        ssql1 += ` tabpneu_sulco.nopneusulco, `;
        ssql1 += ` tabpneu_sulco.datareg, `;
        ssql1 += ` tabpneu_sulco.dataalt, `;
        ssql1 += ` tabpneu_sulco.usuario, `;
        ssql1 += ` tabpneu_sulco.nopneu, `;

        if (placa !== undefined) {
          ssql1 += ` tabpneu_sulco.placa, `;
        }

        if (km !== undefined) {
          ssql1 += ` tabpneu_sulco.km, `;
        }

        // ssql1 += ` tabpneu_sulco.codintegrador, `;
        // ssql1 += ` tabpneu_sulco.nochecklistpneu, `;
        // ssql1 += ` tabpneu_sulco.sulcofabrica, `;
        // ssql1 += ` tabpneu_sulco.sulcominimo, `;
        // ssql1 += ` tabpneu_sulco.utilizado, `;
        // ssql1 += ` tabpneu_sulco.percgeral, `;
        // ssql1 += ` tabpneu_sulco.percutilizado, `;
        // ssql1 += ` tabpneu_sulco.kmrodado, `;
        // ssql1 += ` tabpneu_sulco.alertarecap, `;
        // ssql1 += ` tabpneu_sulco.recapagem, `;

        ssql1 += ` tabpneu_sulco.valor, `;
        ssql1 += ` tabpneu_sulco.valor2, `;
        ssql1 += ` tabpneu_sulco.valor3, `;
        ssql1 += ` tabpneu_sulco.valor4, `;
        ssql1 += ` tabpneu_sulco.nomanutpneu `;
        ssql1 += ` ) `;
        ssql1 += ` VALUES `;
        ssql1 += ` ( `;
        ssql1 += ` (SELECT COALESCE(MAX(T1.nopneusulco),0)+1 FROM tabpneu_sulco T1 where T1.nopneu = ${nopneu}), `;
        ssql1 += ` '${dataAtual}', `;
        ssql1 += ` '${dataAtual}', `;
        ssql1 += ` '${usuario}',`;
        ssql1 += ` ${nopneu},`;

        if (placa !== undefined) {
          ssql1 += ` '${placa}',`;
        }
        if (km !== undefined) {
          ssql1 += ` ${km},`;
        }
        ssql1 += ` ${valor},`;
        ssql1 += ` ${valor2},`;
        ssql1 += ` ${valor3},`;
        ssql1 += ` ${valor4}, `;
        ssql1 += ` ${manutResult.nomanutpneu} `;
        ssql1 += ` ) `;
        ssql1 += ` returning `;
        ssql1 += ` tabpneu_sulco.nopneusulco, `;
        ssql1 += ` tabpneu_sulco.nopneu, `;
        ssql1 += ` tabpneu_sulco.placa, `;
        ssql1 += ` tabpneu_sulco.valor, `;
        ssql1 += ` tabpneu_sulco.valor2, `;
        ssql1 += ` tabpneu_sulco.valor3, `;
        ssql1 += ` tabpneu_sulco.valor4, `;
        ssql1 += ` tabpneu_sulco.nomanutpneu `;
        executeQuery(ssql1, [], function (err2, sulcoResult) {
          if (err2) {
            res.status(500).json(err2);
          } else {
            let ssql2 = ` INSERT INTO tabpneu_calibragem `;
            ssql2 += ` ( `;
            ssql2 += ` nopneucalibragem, `;
            ssql2 += ` datareg, `;
            ssql2 += ` dataalt, `;
            ssql2 += ` nopneu, `;
            ssql2 += ` valor, `;

            if (km !== undefined) {
              ssql2 += ` km, `;
            }

            if (placa !== undefined) {
              ssql2 += ` placa, `;
            }

            ssql2 += ` usuario, `;
            ssql2 += ` nomanutpneu `;
            ssql2 += ` ) `;
            ssql2 += ` VALUES `;
            ssql2 += ` ( `;
            ssql2 += ` (SELECT COALESCE(MAX(T1.nopneucalibragem),0)+1 FROM tabpneu_calibragem T1 where T1.nopneu = ${nopneu}), `;
            ssql2 += ` '${dataAtual}', `;
            ssql2 += ` '${dataAtual}', `;
            ssql2 += ` ${nopneu},`;
            ssql2 += ` ${calibragem},`;

            if (km !== undefined) {
              ssql2 += ` ${km},`;
            }

            if (placa !== undefined) {
              ssql2 += ` '${placa}',`;
            }

            ssql2 += ` '${usuario}', `;
            ssql2 += ` ${manutResult.nomanutpneu} `;
            ssql2 += ` ) `;
            ssql2 += ` returning `;
            ssql2 += ` tabpneu_calibragem.nopneucalibragem, `;
            ssql2 += ` tabpneu_calibragem.valor, `;
            ssql2 += ` tabpneu_calibragem.km, `;
            ssql2 += ` tabpneu_calibragem.nomanutpneu `;
            executeQuery(ssql2, [], function (err3, calibResult) {
              if (err3) {
                res.status(500).json(err3);
              } else {
                res.status(200).json({ sulcoResult, calibResult, manutResult });
              }
            });
          }
        });
      }
    });
  } catch (error) {
    res.sendStatus(500);
  }
}

export { inserirManutPneu };
