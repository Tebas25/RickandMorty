import axios from "axios"
import type { Character, CharacterResponse } from "./character"

export const fetchAllCharacters = async (): Promise<Character[]> => {
    try {
        const url = "https://rickandmortyapi.com/api/character"
        const response = await axios.get<CharacterResponse>(url)
        return response.data.results
    } catch (error) {
        console.error("Error al cargar los personajes", error)
        return []
    }
}

export const fetchCharacterById = async (id: string): Promise<Character | null> => {
    try {
        const url = `https://rickandmortyapi.com/api/character/${id}`
        const response = await axios.get<Character>(url)
        return response.data
    } catch (error) {
        console.error("Error al cargar el personaje", error)
        return null
    }
}