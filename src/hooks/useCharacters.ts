import { useCallback, useEffect, useState } from "react"
import type { Character } from "./character";
import { fetchAllCharacters } from "./character.request";

export const useCharacters = () => {
    const [, setLoadingCharacters] = useState(false);
    const [characters, setCharacters] = useState<Character[]>([]);

    const getAllCharacters = useCallback(async () => {
        try {
            setLoadingCharacters(true);
            const result = await fetchAllCharacters();
            if (result) {
                setCharacters(result);
            } else {
                setCharacters([]);
            }
        } catch (error) {
            setCharacters([]);
        } finally {
            setLoadingCharacters(false);
        }
    }, [])

    useEffect(() => {
        getAllCharacters();
    }, [getAllCharacters]);

    return {
        characters,
    }
}