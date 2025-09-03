async function redirecionarApp(req, res) {
    const { link } = req.query
    res.redirect(link)
}

export { redirecionarApp }
