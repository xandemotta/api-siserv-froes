async function status(req, res) {
    try {
        res.status(200).json({
            error: false,
            retorno_mm: 'Api funcionando 100%',
        })
    } catch (error) {
        res.sendStatus(500)
    }
}

export { status }
