function isValidCpf(cpf) {
    cpf = cpf?.replace(/\D/g, '')

    if (cpf?.length !== 11) {
        return false
    }

    if (/^(\d)\1{10}$/.test(cpf)) {
        return false
    }

    return true
}

function formatCpf(cpf) {
    if (cpf === undefined) {
        return ''
    }

    const isValidCPF = isValidCpf(cpf)

    if (isValidCPF) {
        cpf = cpf.replace(/\D/g, '')

        cpf = cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4')

        return cpf
    }

    return ''
}

export { formatCpf, isValidCpf }
