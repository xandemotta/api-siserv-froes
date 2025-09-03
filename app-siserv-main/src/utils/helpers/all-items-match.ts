export function allItemsHaveMatch(array1: any[], array2: any[], field: string) {
    return array1.every((item1) => {
        return array2.some((item2) => item1[field] === item2[field])
    })
}
