interface aditionalInfo {
    name: string;
    url: string;
}

export interface Character {
    id: number;
    name: string;
    status: string;
    species: string;
    type?: string;
    gender: string;
    origin: aditionalInfo;
    location: aditionalInfo;
    image: string;
    episode: string[];
}

export interface CharacterResponse {
    info: {
        count: number;
        pager: number;
        next: string | null;
        prev: string | null;
    }
    results: Character[];
}