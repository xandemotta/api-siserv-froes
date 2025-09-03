export interface ILocation {
    latitude: number
    longitude: number
}

export const isWithinRange = (
    loc1: ILocation,
    loc2: ILocation,
    range: number
): boolean => {
    const R = 6371000 // Raio da terra em metros
    const toRadians = (degrees: number) => (degrees * Math.PI) / 180

    const lat1 = toRadians(loc1.latitude)
    const lon1 = toRadians(loc1.longitude)
    const lat2 = toRadians(loc2.latitude)
    const lon2 = toRadians(loc2.longitude)

    const deltaLat = lat2 - lat1
    const deltaLon = lon2 - lon1

    const a =
        Math.sin(deltaLat / 2) * Math.sin(deltaLat / 2) +
        Math.cos(lat1) *
            Math.cos(lat2) *
            Math.sin(deltaLon / 2) *
            Math.sin(deltaLon / 2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

    const distance = R * c

    console.log({ distance })

    return distance <= range
}

export const distanceBetweenPoints = (coord1: number[], coord2: number[]) => {
    const EARTH_RADIUS = 6371000
    const toRad = (angle) => (angle * Math.PI) / 180
    const [lon1, lat1] = coord1
    const [lon2, lat2] = coord2

    const dLat = toRad(lat2 - lat1)
    const dLon = toRad(lon2 - lon1)

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))

    return EARTH_RADIUS * c // Distância em metros
}
