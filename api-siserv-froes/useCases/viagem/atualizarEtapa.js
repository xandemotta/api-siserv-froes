import { executeQuery } from '../../config/database.js'

async function atualizarEtapa(req, res) {
    try {
        const {
            noviagem,
            sequencia,
            app_situacao,
            cancelar,
            cancelar_motivo,
            // cancelar_data,
            reentrega,
            reentrega_motivo,
            reentrega_data,
        } = req.body

        if (!noviagem) {
            return res
                .status(400)
                .send({ message: 'Precisa ser informado o código da viagem. ' })
        }

        if (!sequencia) {
            return res
                .status(400)
                .send({
                    message: 'Precisa ser informado a sequencia da viagem. ',
                })
        }

        let ssql = ` UPDATE tabviagem_etapa SET `

        cancelar
            ? (ssql += ` tabviagem_etapa.cancelar = '${cancelar}', `)
            : (ssql += ` `)
        cancelar && cancelar_motivo
            ? (ssql += ` tabviagem_etapa.cancelar_motivo = '${cancelar_motivo}', `)
            : (ssql += ` `)
        // cancelar && cancelar_data
        //     ? (ssql += ` tabviagem_etapa.cancelar_data = '${cancelar_data}', `)
        //     : (ssql += ` `)

        reentrega
            ? (ssql += ` tabviagem_etapa.reentrega = '${reentrega}', `)
            : (ssql += ` `)
        reentrega && reentrega_motivo
            ? (ssql += ` tabviagem_etapa.reentrega_motivo = '${reentrega_motivo}', `)
            : (ssql += ` `)
        reentrega && reentrega_data
            ? (ssql += ` tabviagem_etapa.reentrega_data = '${reentrega_data}', `)
            : (ssql += ` `)

        app_situacao
            ? (ssql += ` tabviagem_etapa.app_situacao = ${app_situacao} `)
            : (ssql += ` tabviagem_etapa.app_situacao = NULL `)

        ssql += ` WHERE tabviagem_etapa.noviagem = ${noviagem} `
        ssql += ` AND tabviagem_etapa.sequencia = ${sequencia}`

        ssql += ` RETURNING `
        ssql += ` tabviagem_etapa.noviagem, `
        ssql += ` tabviagem_etapa.sequencia, `
        ssql += ` tabviagem_etapa.app_situacao, `
        ssql += ` tabviagem_etapa.cancelar, `
        ssql += ` tabviagem_etapa.cancelar_motivo `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log(err)
                return res.status(500).json(err)
            } else {
                return res.status(200).json(result)
            }
        })
    } catch (error) {
        return res.sendStatus(500)
    }
}

export { atualizarEtapa }
