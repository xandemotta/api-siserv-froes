import { executeQuery } from "../../config/database.js";

async function acompanhamentoFluxo(req, res) {
  try {
    let ssql = ` select `;
    ssql += ` torre_acomp_fluxoop.nofluxoop, `;
    ssql += ` cast(torre_acomp_fluxoop.descricao as varchar(50) character SET UTF8)descricao, `;
    ssql += ` torre_acomp_fluxoop.nomovtra, `;
    ssql += ` cast(torre_acomp_fluxoop.nomstatusfre as varchar(50) character SET UTF8)nomstatusfre, `;
    ssql += ` cast(torre_acomp_fluxoop.cliente as varchar(60) character SET UTF8)cliente,`;
    ssql += ` cast(torre_acomp_fluxoop.rota as varchar(150) character SET UTF8)rota, `;
    ssql += ` cast(torre_acomp_fluxoop.nomtipfre as varchar(50) character SET UTF8)nomtipfre, `;
    ssql += ` cast(torre_acomp_fluxoop.nomtipcarga as varchar(50) character SET UTF8)nomtipcarga, `;
    ssql += ` cast(torre_acomp_fluxoop.nomtipveic as varchar(50) character SET UTF8)nomtipveic, `;
    ssql += ` torre_acomp_fluxoop.datainclusaofluxo, `;
    ssql += ` cast(torre_acomp_fluxoop.tracao as varchar(7) character SET UTF8)tracao, `;
    ssql += ` cast(torre_acomp_fluxoop.reboque1 as varchar(7) character SET UTF8)reboque1, `;
    ssql += ` cast(torre_acomp_fluxoop.reboque2 as varchar(7) character SET UTF8)reboque2, `;
    ssql += ` cast(torre_acomp_fluxoop.motorista as varchar(150) character SET UTF8)motorista, `;
    ssql += ` torre_acomp_fluxoop.slaconclusao, `;
    ssql += ` cast(torre_acomp_fluxoop.documentofiscal as varchar(500) character SET UTF8)documentofiscal, `;
    ssql += ` cast(torre_acomp_fluxoop.nomsitveic as varchar(50) character SET UTF8)nomsitveic, `;
    ssql += ` torre_acomp_fluxoop.norec, `;
    ssql += ` torre_acomp_fluxoop.slacor, `;
    ssql += ` torre_acomp_fluxoop.sequencia `;
    ssql += ` from torre_acomp_fluxoop `;
    ssql += ` where torre_acomp_fluxoop.descricao <> 'FINALIZADO' `;
    ssql += ` order by `;
    ssql += ` torre_acomp_fluxoop.slaconclusao desc, `;
    ssql += ` torre_acomp_fluxoop.nomovtra desc `;

    executeQuery(ssql, [], function (err, result) {
      if (err) {
        console.log(err, ssql);
        res.status(500).json(err);
      } else {
        res.status(200).json(result);
      }
    });
  } catch (error) {
    res.sendStatus(500);
  }
}

export { acompanhamentoFluxo };
