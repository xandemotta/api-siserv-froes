import { executeQuery } from "../../config/database.js";

export async function buscarDocIntegracao(req, res) {
    try {
        let ssql = ` SELECT `
        ssql += ` integr_docfiscal.GEN_INTEGRDOCFISCAL, `
        ssql += ` integr_docfiscal.TIPO, `
        ssql += ` integr_docfiscal.DATALOG, `
        ssql += ` integr_docfiscal.USUARIO, `
        ssql += ` integr_docfiscal.TIPODOCFISCAL, `
        ssql += ` integr_docfiscal.NOFRE, `
        ssql += ` integr_docfiscal.NODOC, `
        ssql += ` integr_docfiscal.INTEGR_DATA, `
        ssql += ` integr_docfiscal.INTEGR_RETORNO, `
        ssql += ` integr_docfiscal.NOCOB, `
        ssql += ` integr_docfiscal.TIPOCOB, `
        ssql += ` integr_docfiscal.NOEMP, `
        ssql += ` integr_docfiscal.TIPONFS `
        ssql += ` FROM integr_docfiscal `
        ssql += ` WHERE (integr_docfiscal.INTEGR_DATA IS NULL OR integr_docfiscal.INTEGR_RETORNO)`
        ssql += ` ORDER BY integr_docfiscal.DATALOG DESC `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        return {
            error: true,
            error_message: error.toString(),
            retorno_mm:
                'Falha interna na API ao buscar documentos no banco de dados.',
        }
    }
}
