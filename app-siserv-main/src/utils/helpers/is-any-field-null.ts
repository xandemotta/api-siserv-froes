export const isAnyFieldNull = (obj) => {
    return Object.values(obj).some((value) => value === null)
}
