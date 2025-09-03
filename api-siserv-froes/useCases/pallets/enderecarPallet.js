import { executeQuery } from '../../config/database.js'

async function enderecarPallet(req, res) {
    const {
        noarm,
        bloco,
        linha,
        nivel,
        apto,
        skupallet,
        datavalidade,
        lote,
        container,
        nopallet,
        status,
    } = req.body

    if (!bloco) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um BLOCO' })
    }

    if (!linha) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado uma LINHA' })
    }

    if (!nivel) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um NIVEL' })
    }

    if (!apto) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um APTO' })
    }

    // if (!skupallet) {
    //     return res
    //         .status(400)
    //         .send({ message: 'Precisa ser informado um SKUPALLET' })
    // }

    // if (!datavalidade) {
    //     return res
    //         .status(400)
    //         .send({ message: 'Precisa ser informado uma DATAVALIDADE' })
    // }

    // if (!lote) {
    //     return res
    //         .status(400)
    //         .send({ message: 'Precisa ser informado um LOTE' })
    // }

    // if (!container) {
    //     return res
    //         .status(400)
    //         .send({ message: 'Precisa ser informado um CONTAINER' })
    // }

    if (!nopallet) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um NOPALLET' })
    }

    if (!status) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um STATUS' })
    }

    try {
        let ssql = ` UPDATE TABPALLET SET`
        ssql += ` TABPALLET.noarm = ${noarm}, `
        ssql += ` TABPALLET.bloco = '${bloco}', `
        ssql += ` TABPALLET.linha = '${linha}', `
        ssql += ` TABPALLET.nivel = '${nivel}', `
        ssql += ` TABPALLET.apto = '${apto}', `
        skupallet
            ? (ssql += ` TABPALLET.skupallet = '${skupallet}', `)
            : (ssql += ` TABPALLET.skupallet = NULL,`)
        datavalidade
            ? (ssql += ` TABPALLET.datavalidade = '${datavalidade}', `)
            : (ssql += ` TABPALLET.datavalidade = NULL,`)
        lote
            ? (ssql += ` TABPALLET.lote = '${lote}', `)
            : (ssql += ` TABPALLET.lote = NULL,`)
        container
            ? (ssql += ` TABPALLET.container = '${container}', `)
            : (ssql += ` TABPALLET.container = NULL,`)
        ssql += ` TABPALLET.status = '${status}' `
        ssql += ` WHERE TABPALLET.nopallet = ${nopallet} `
        ssql += ` RETURNING nopallet `

        executeQuery(ssql, [], function (err, result) {
            if (err) {
                console.log(err)
                res.status(500).json(err)
            } else {
                console.log(result)
                res.status(200).json(result)
            }
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { enderecarPallet }
