type Points = {
    origin: number[] // [longitude, latitude]
    destination: number[] // [longitude, latitude]
}

export async function getPoints(points: Points): Promise<[[number, number]]> {
    const response = await fetch(
        `https://api.openrouteservice.org/v2/directions/driving-car?api_key=5b3ce3597851110001cf62481a2689b45bc34816884e5f1dc79c0ff3&start=${points.origin[0]},${points.origin[1]}&end=${points.destination[0]},${points.destination[1]}`
    )
    const data = await response.json()

    if (data?.features?.[0]?.geometry) {
        const newCoordinates = data.features?.[0]?.geometry?.coordinates
        return newCoordinates
    }

    return [[0, 0]]
}
