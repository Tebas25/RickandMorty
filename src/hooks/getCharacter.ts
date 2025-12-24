import { useCallback, useState } from "react";
import type { Character } from "./character";
import { fetchCharacterById } from "./character.request";

export const getCharacter = () => {
    const [, setLoadingCharacter] = useState(false);
    const [character, setCharacter] = useState<Character | null>(null);
    const [, setError] = useState<string | null>(null);

    const fetchCharacter = useCallback(async(id: string) => {
        if(!id) {
            setCharacter(null);
            return;
        }
        setLoadingCharacter(true);
        setError(null);
        
        try {
            const result = await fetchCharacterById(id)
            setCharacter(result);
            if(!result) {
                setError("Personaje no encontrado");
            }
        } catch(error) {
            setError("Error al cargar el personaje");
            setCharacter(null);
        } finally {
            setLoadingCharacter(false);
        }
    }, []);


    const handleSearchCharacter = async (id: string) => {
        await fetchCharacter(id);
    }

    const clearCharacter = () => setCharacter(null);

    return {
        character,
        handleSearchCharacter,
        clearCharacter
    }
}