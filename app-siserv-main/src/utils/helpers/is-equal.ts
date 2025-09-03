export function isEqual(obj1: any, obj2: any): boolean {
    if (obj1 === obj2) {
        return true // Both are the same reference
    }

    if (obj1 == null || obj2 == null) {
        return false // One is null or undefined, the other is not
    }

    if (typeof obj1 !== 'object' || typeof obj2 !== 'object') {
        return false // One is an object, the other is not
    }

    const keys1 = Object.keys(obj1)
    const keys2 = Object.keys(obj2)

    if (keys1.length !== keys2.length) {
        return false // Objects have different number of keys
    }

    for (const key of keys1) {
        if (!keys2.includes(key) || !isEqual(obj1[key], obj2[key])) {
            return false // Key is not in both objects or values are not equal
        }
    }

    return true // All checks passed, objects are deeply equal
}

export const isArraysEqual = (arr1: any[], arr2: any[]) => {
    if (arr1.length !== arr2.length) return false
    return arr1.every((obj, index) =>
        Object.keys(obj).every((key) => obj[key] === arr2[index][key])
    )
}
