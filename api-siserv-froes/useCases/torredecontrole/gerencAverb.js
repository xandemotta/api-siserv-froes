import { executeQuery } from "../../config/database.js";

async function gerencAverb(req, res) {
  try {
    const { tipo_doc, noemp, data_ini, data_fin } = req.body;

    let ssql = ` SELECT `;
    ssql += ` * `;
    ssql += ` from ( `;
    ssql += ` select `;
    ssql += ` 'CTe' as TIPODOC, `;
    ssql += ` TABCTRC.noemp as NOEMP, `;
    ssql += ` TABCTRC.noctrc as NODOC, `;
    ssql += ` TABCTRC.STATUSCTE as STATUS, `;
    ssql += ` TABCTRC.DATAEMI, `;
    ssql += ` CAST((SELECT nomtipfre FROM tabtipfre WHERE notipfre = (SELECT first 1 notipfre FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabctrc WHERE noctrc = tabctrc.noctrc AND noemp = tabctrc.noemp))) AS varchar(50) CHARACTER SET WIN1252)nomtipfre, `;
    ssql += ` CAST((SELECT nomtipcarga FROM tabtipcarga WHERE notipcarga = (SELECT first 1 notipcarga FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabctrc WHERE noctrc = tabctrc.noctrc AND noemp = tabctrc.noemp))) AS varchar(50) CHARACTER SET WIN1252)nomtipcarga, `;
    ssql += ` CAST((SELECT descricaoseguro FROM pedido_seguro((SELECT first 1 nomovtra FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabctrc WHERE noctrc = tabctrc.noctrc AND noemp = tabctrc.noemp)))) AS varchar(5000) CHARACTER SET WIN1252)descricaoseguro, `;
    ssql += ` CAST((SELECT nomseg FROM tabemp_seg WHERE noemp = tabctrc.noemp AND tiposeg = 'RCTR-C') AS varchar(50) CHARACTER SET WIN1252)nomseg, `;
    ssql += ` CAST((SELECT apolice FROM tabemp_seg WHERE noemp = tabctrc.noemp AND tiposeg = 'RCTR-C') AS varchar(50) CHARACTER SET WIN1252)apolice, `;
    ssql += ` CAST((SELECT nomcli FROM tabcli WHERE nocli = (SELECT first 1 nocli FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabctrc WHERE noctrc = tabctrc.noctrc AND noemp = tabctrc.noemp))) AS varchar(50) CHARACTER SET WIN1252)nomcli, `;
    ssql += ` CIDCOL.nomcid || '/' || CIDCOL.ufcid || ' - ' || CIDENT.nomcid || '/' || CIDENT.ufcid as ROTA, `;
    ssql += ` TABCTRC.totalnf,  `;
    ssql += ` CAST((SELECT first 1 placacav FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabctrc WHERE noctrc = tabctrc.noctrc AND noemp = tabctrc.noemp)) AS varchar(50) CHARACTER SET WIN1252)placacav, `;
    ssql += ` CAST((SELECT first 1 placacar FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabctrc WHERE noctrc = tabctrc.noctrc AND noemp = tabctrc.noemp)) AS varchar(50) CHARACTER SET WIN1252)placacar `;
    ssql += ` from `;
    ssql += ` TABCTRC `;
    ssql += ` inner join TABEMP on TABEMP.NOEMP = TABCTRC.NOEMP `;
    ssql += ` inner join TABCLI COL on COL.NOCLI = TABCTRC.nocli_col `;
    ssql += ` inner join TABCID CIDCOL on CIDCOL.NOCID = COL.NOCID `;
    ssql += ` inner join TABCLI ENT on ENT.NOCLI = TABCTRC.nocli_ent `;
    ssql += ` inner join TABCID CIDENT on CIDENT.NOCID = ENT.NOCID `;
    ssql += ` where `;
    ssql += ` TABCTRC.AVERB_PROT IS NULL `;
    ssql += ` AND TABCTRC.AVERB_DATA IS NULL `;
    ssql += ` AND TABCTRC.STATUSCTE = 'CONCLUIDO' `;

    ssql += ` union all `;

    ssql += ` select `;
    ssql += ` 'NFSe' as TIPODOC, `;
    ssql += ` TABCOB.noemp as NOEMP, `;
    ssql += ` TABCOB.nocob as NODOC, `;
    ssql += ` TABCOB.statusnfse as STATUS, `;
    ssql += ` TABCOB.dataemi, `;
    ssql += ` CAST((SELECT nomtipfre FROM tabtipfre WHERE notipfre = (SELECT first 1 notipfre FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabcob_pro WHERE nocob = tabcob.nocob AND noemp = tabcob.noemp))) AS varchar(50) CHARACTER SET WIN1252)nomtipfre, `;
    ssql += ` CAST((SELECT nomtipcarga FROM tabtipcarga WHERE notipcarga = (SELECT first 1 notipcarga FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabcob_pro WHERE nocob = tabcob.nocob AND noemp = tabcob.noemp))) AS varchar(50) CHARACTER SET WIN1252)nomtipcarga, `;
    ssql += ` CAST((SELECT descricaoseguro FROM pedido_seguro((SELECT first 1 nomovtra FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabcob_pro WHERE nocob = tabcob.nocob AND noemp = tabcob.noemp)))) AS varchar(5000) CHARACTER SET WIN1252)descricaoseguro, `;
    ssql += ` CAST((SELECT nomseg FROM tabemp_seg WHERE noemp = tabcob.noemp AND tiposeg = 'RCTR-C') AS varchar(50) CHARACTER SET WIN1252)nomseg, `;
    ssql += ` CAST((SELECT apolice FROM tabemp_seg WHERE noemp = tabcob.noemp AND tiposeg = 'RCTR-C') AS varchar(50) CHARACTER SET WIN1252)apolice, `;
    ssql += ` CAST((SELECT nomcli FROM tabcli WHERE nocli = (SELECT first 1 nocli FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabcob_pro WHERE nocob = tabcob.nocob AND noemp = tabcob.noemp))) AS varchar(50) CHARACTER SET WIN1252)nomcli, `;
    ssql += ` CIDCOL.nomcid || '/' || CIDCOL.ufcid || ' - ' || CIDENT.nomcid || '/' || CIDENT.ufcid as ROTA, `;
    ssql += ` (select SUM(COALESCE(C.vlrmerc, 0)) from TABCOB_PRO C where C.nocob = TABCOB.NOCOB)vlrmerc, `;
    ssql += ` CAST((SELECT first 1 placacav FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabcob_pro WHERE nocob = tabcob.nocob AND noemp = tabcob.noemp)) AS varchar(50) CHARACTER SET WIN1252)placacav, `;
    ssql += ` CAST((SELECT first 1 placacar FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabcob_pro WHERE nocob = tabcob.nocob AND noemp = tabcob.noemp)) AS varchar(50) CHARACTER SET WIN1252)placacar `;
    ssql += ` from `;
    ssql += ` TABCOB `;
    ssql += ` inner join TABEMP on TABEMP.NOEMP = TABCOB.NOEMP `;
    ssql += ` inner join TABCLI COL on COL.NOCLI = tabcob.nocli `;
    ssql += ` inner join TABCID CIDCOL on CIDCOL.NOCID = COL.NOCID `;
    ssql += ` inner join TABCLI ENT on ENT.NOCLI = tabcob.nocli `;
    ssql += ` inner join TABCID CIDENT on CIDENT.NOCID = ENT.NOCID `;
    ssql += ` where `;
    ssql += ` TABCOB.AVERB_PROT IS NULL `;
    ssql += ` AND TABCOB.AVERB_DATA IS NULL `;
    ssql += ` AND TABCOB.STATUSNFSE = 'AUTORIZADO' `;

    ssql += ` union all `;

    ssql += ` select `;
    ssql += ` 'MDFe' as TIPODOC, `;
    ssql += ` TABMDFE.noemp as NOEMP, `;
    ssql += ` TABMDFE.numero as NODOC, `;
    ssql += ` TABMDFE.status as STATUS, `;
    ssql += ` TABMDFE.datemi, `;
    ssql += ` CAST((SELECT nomtipfre FROM tabtipfre WHERE notipfre = (SELECT first 1 notipfre FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabmdfe_item WHERE nomdfe = tabmdfe.nomdfe AND noemp = tabmdfe.noemp))) AS varchar(50) CHARACTER SET WIN1252)nomtipfre, `;
    ssql += ` CAST((SELECT nomtipcarga FROM tabtipcarga WHERE notipcarga = (SELECT first 1 notipcarga FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabmdfe_item WHERE nomdfe = tabmdfe.nomdfe AND noemp = tabmdfe.noemp))) AS varchar(50) CHARACTER SET WIN1252)nomtipcarga, `;
    ssql += ` CAST((SELECT descricaoseguro FROM pedido_seguro((SELECT first 1 nomovtra FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabmdfe_item WHERE nomdfe = tabmdfe.nomdfe AND noemp = tabmdfe.noemp)))) AS varchar(5000) CHARACTER SET WIN1252)descricaoseguro, `;
    ssql += ` CAST((SELECT nomseg FROM tabemp_seg WHERE noemp = tabmdfe.noemp AND tiposeg = 'RCTR-C') AS varchar(50) CHARACTER SET WIN1252)nomseg, `;
    ssql += ` CAST((SELECT apolice FROM tabemp_seg WHERE noemp = tabmdfe.noemp AND tiposeg = 'RCTR-C') AS varchar(50) CHARACTER SET WIN1252)apolice, `;
    ssql += ` CAST((SELECT nomcli FROM tabcli WHERE nocli = (SELECT first 1 nocli FROM tabmovtra WHERE nomovtra = (SELECT first 1 nomovtra FROM tabmdfe_item WHERE nomdfe = tabmdfe.nomdfe AND noemp = tabmdfe.noemp))) AS varchar(50) CHARACTER SET WIN1252)nomcli, `;
    ssql += ` CIDCARR.nomcid || '/' || CIDCARR.ufcid || ' - ' || CIDENTR.nomcid || '/' || CIDENTR.ufcid as ROTA, `;
    ssql += ` TABMDFE.vlrcarga, `;
    ssql += ` TABMDFE.placacav, `;
    ssql += ` TABMDFE.placacar `;
    ssql += ` from `;
    ssql += ` TABMDFE `;
    ssql += ` inner join TABEMP on TABEMP.NOEMP = TABMDFE.NOEMP `;
    ssql += ` inner join TABCID CIDCARR on CIDCARR.NOCID = TABMDFE.NOCIDCARR `;
    ssql += ` inner join TABCID CIDENTR on CIDENTR.NOCID = TABMDFE.NOCIDENTR `;
    ssql += ` where `;
    ssql += ` TABMDFE.AVERB_PROT IS NULL `;
    ssql += ` AND TABMDFE.AVERB_DATA IS NULL `;
    ssql += ` AND TABMDFE.STATUS = 'Autorizado o uso do MDF-e' `;
    ssql += ` ) result `;

    ssql += ` WHERE nodoc > 0 `;

    if (tipo_doc) {
      ssql += ` AND tipodoc = '${tipo_doc}' `;
    }

    if (noemp) {
      ssql += ` AND noemp = ${noemp} `;
    }

    if (data_ini && data_fin) {
      ssql += ` AND dataemi `;
      ssql += ` between '${data_ini}' AND '${data_fin}' `;
    }

    if (data_fin && !data_ini) {
      ssql += ` AND dataemi `;
      ssql += ` <= '${data_fin}' `;
    }

    if (data_ini && !data_fin) {
      ssql += ` AND dataemi `;
      ssql += ` >= '${data_ini}' `;
    }

    ssql += ` order by DATAEMI desc, NODOC desc; `;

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

export { gerencAverb };
