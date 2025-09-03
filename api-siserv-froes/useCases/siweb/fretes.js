import { executeQuery } from "../../config/database.js";

async function fretes(req, res) {
	const { cgccli, dataini, datafin } = req.body;

	if (!cgccli) {
		return res
			.status(400)
			.send({ message: "Precisa informar o CNPJ do cliente." });
	}

	try {
		let ssql = ` select `;
		ssql += ` (SELECT COUNT(TABFALLOW.NOMOVTRA) FROM TABFALLOW WHERE TABFALLOW.NOMOVTRA = TABMOVTRA.NOMOVTRA) as QTDEFOLLOW, `;
		ssql += ` (SELECT COUNT(PORTAL_PEDIDO_DOCFISCAL.CHAVE) FROM PORTAL_PEDIDO_DOCFISCAL (TABMOVTRA.NOMOVTRA)) as QTDEDOCFISCAL, `;
		ssql += ` (SELECT COUNT(TABCOMPROVANTE.NOCOMPROVANTE) FROM TABCOMPROVANTE WHERE TABCOMPROVANTE.NOMOVTRA = TABMOVTRA.NOMOVTRA) AS QTDEARQUIVO, `;
		ssql += ` (SELECT COUNT (*) FROM TABMOVTRA_OCO LEFT OUTER JOIN TABMOT_OCOEDI ON TABMOT_OCOEDI.NOMOT_OCOEDI = TABMOVTRA_OCO.NOMOT_OCOEDI WHERE TABMOVTRA_OCO.NOMOVTRA = TABMOVTRA.NOMOVTRA AND TABMOVTRA_OCO.DATA IS NOT NULL) QTDEOCORRENCIA, `;
		ssql += ` tabmovtra.nomovtra, `;
		ssql += ` (SELECT LIST(nonf, '-') FROM tabmovtra_nf WHERE nomovtra = tabmovtra.nomovtra) AS list_nf_cli, `;
		ssql += ` tabmovtra.data, `;
		ssql += ` (SELECT nomtipcarga FROM tabtipcarga WHERE notipcarga = tabmovtra.notipcarga) as tip_carga, `;
		ssql += ` (SELECT nomcli FROM tabcli WHERE nocli = tabmovtra.nomot) as nom_mot, `;
		ssql += ` (SELECT cgccli FROM tabcli WHERE nocli = tabmovtra.nomot) as cgc_mot, `;
		ssql += ` (SELECT placacav FROM tabcli WHERE nocli = tabmovtra.nomot), `;
		ssql += ` (SELECT placacar FROM tabcli WHERE nocli = tabmovtra.nomot), `;
		ssql += ` (SELECT placacar2 FROM tabcli WHERE nocli = tabmovtra.nomot), `;
		ssql += ` (SELECT tipodocfiscal FROM docfiscal_pedido(tabmovtra.nomovtra)), `;
		ssql += ` (SELECT LIST(noctrc, '-') FROM tabctrc WHERE nomovtra = tabmovtra.nomovtra) AS list_ctrc, `;
		ssql += ` tabmovtra.processo as ref_cliente, `;
		ssql += ` tabmovtra.container, `;
		ssql += ` (SELECT nomcli FROM tabcli WHERE nocli = tabmovtra.nocli_dest) as destinatario, `;
		ssql += ` (SELECT ufcid FROM tabcid WHERE nocid = (SELECT nocid FROM tabcli WHERE nocli = tabmovtra.nocli_agend)) as uf_col, `;
		ssql += ` (SELECT nomcid FROM tabcid WHERE nocid = (SELECT nocid FROM tabcli WHERE nocli = tabmovtra.nocli_agend)) as cid_col, `;
		ssql += ` (SELECT nomcid FROM tabcid WHERE nocid = (SELECT nocid FROM tabcli WHERE nocli = tabmovtra.nocli_dest)) as cid_ent, `;
		ssql += ` (SELECT ufcid FROM tabcid WHERE nocid = (SELECT nocid FROM tabcli WHERE nocli = tabmovtra.nocli_dest)) as uf_ent, `;
		ssql += ` (SELECT nomstatusfre FROM tabstatusfre WHERE nostatusfre = tabmovtra.nostatusfre) as status_frete, `;
		ssql += ` (SELECT max(data) FROM tabfallow WHERE nomovtra = tabmovtra.nomovtra) as data_follow, `;
		ssql += ` (SELECT status FROM tabfallow WHERE nomovtra = tabmovtra.nomovtra AND data = (SELECT max(data) FROM tabfallow WHERE nomovtra = tabmovtra.nomovtra)) as status_follow, `;
		ssql += ` (SELECT max(data) FROM tabmovtra_oco WHERE nomovtra = tabmovtra.nomovtra) as data_ocorrencia, `;
		ssql += ` (SELECT obs FROM tabmovtra_oco WHERE nomovtra = tabmovtra.nomovtra AND data = (SELECT max(data) FROM tabmovtra_oco WHERE nomovtra = tabmovtra.nomovtra)) as desc_ocorrencia, `;
		ssql += ` tabmovtra.dataentregue, `;
		ssql += ` tabmovtra.vlrfrete, `;
		ssql += ` tabmovtra.vlrped, `;
		ssql += ` tabmovtra.vlrgris, `;
		ssql += ` tabmovtra.vlrseg, `;
		ssql += ` tabmovtra.icmvlr, `;
		ssql += ` tabmovtra.vlrout, `;
		ssql += ` tabmovtra.totalfrete `;
		ssql += ` from tabmovtra `;
		ssql += ` where tabmovtra.nomovtra > 0 `;
		ssql += ` and tabmovtra.cancelado = 'F' `;
		// ssql += ` and tabmovtra.cancelado is null `;
		// ssql += ` tabmovtra.nocli in ('inserir cliente') `;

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

		ssql += ` AND tabmovtra.nocli IN (SELECT NOCLI FROM tabcli WHERE CGCCLI = '${cgccli}' OR NOREDE = (SELECT NOREDE FROM tabcli WHERE CGCCLI = '${cgccli}' AND NOREDE IS NOT NULL)) `;

		ssql += ` order by `;
		ssql += ` tabmovtra.nomovtra desc`;

		executeQuery(ssql, [], (err, result) => {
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

export { fretes };
