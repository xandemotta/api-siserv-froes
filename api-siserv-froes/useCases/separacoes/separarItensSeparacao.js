import { executeQuery } from '../../config/database.js'

async function separarItensSeparacao(req, res) {
    const {
        qtdeseparado,
        nosepara,
        itemnoosmov,
        noosmov,
        nopro,
        gen_noseparamov,
    } = req.body

    if (!qtdeseparado) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um QTDESEPARADO' })
    }

    if (!nosepara) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um NOSEPARA' })
    }

    if (!itemnoosmov) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um ITEMNOOSMOV' })
    }

    if (!noosmov) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um NOOSMOV' })
    }

    if (!nopro) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um NOPRO' })
    }

    if (!gen_noseparamov) {
        return res
            .status(400)
            .send({ message: 'Precisa ser informado um GEN_NOSEPARAMOV' })
    }

    const qtdeseparadoInt = parseFloat(qtdeseparado)

    try {
        let ssql = ' update tabsepara_mov '
        ssql += ' set tabsepara_mov.qtdeseparado = ? '
        ssql += ' where tabsepara_mov.nosepara = ? '
        ssql += ' and tabsepara_mov.itemnoosmov = ? '
        ssql += ' and tabsepara_mov.noosmov = ? '
        ssql += ' and tabsepara_mov.nopro = ? '
        ssql += ' and tabsepara_mov.gen_noseparamov = ? '
        ssql += ' RETURNING '
        ssql += ' itemnoosmov, '
        ssql += ' noosmov, '
        ssql += ' nopro, '
        ssql += ' gen_noseparamov '

        executeQuery(
            ssql,
            [
                qtdeseparadoInt,
                nosepara,
                itemnoosmov,
                noosmov,
                nopro,
                gen_noseparamov,
            ],
            function (err, result) {
                if (err) {
                    console.log(ssql, err)
                    res.status(500).json(err)
                } else {
                    res.status(200).json(result)
                }
            }
        )
    } catch (error) {
        res.sendStatus(500)
    }
}

export { separarItensSeparacao }
