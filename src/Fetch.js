export const getCharacterList = async () => {
    const htttpRes = await fetch("https://akabab.github.io/starwars-api/api/all.json")
    const data = await htttpRes.json()
    return data
    
}

export const getPlanetList = async () => {
    const httpRes = await fetch("https://starwars-databank-server.vercel.app/api/v1/locations")
    const data = await httpRes.json()
    return data.data
}

export const getVehicleList = async () => {
    const httpRes = await fetch("https://starwars-databank-server.vercel.app/api/v1/vehicles")
    const data = await httpRes.json()
    return data.data
}
