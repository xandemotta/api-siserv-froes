function formatCnpj(cnpj) {
    const numericCnpj = cnpj.replace(/\D/g, '')

    // Apply the formatting
    return numericCnpj.replace(
        /^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/,
        '$1.$2.$3/$4-$5'
    )
}

function needsFormatting(cnpj) {
    return !/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/.test(cnpj)
}

export { formatCnpj, needsFormatting }
