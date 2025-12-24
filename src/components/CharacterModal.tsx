import { useState } from "react";
import { Modal, Button } from "@heroui/react";
import { askGeminiAboutCharacter } from "../hooks/gemini.request";
import type { Character } from "../hooks/character"; 

interface Props {
  character: Character;
}

export const CharacterModalContent = ({ character }: Props) => {
  const [aiDescription, setAiDescription] = useState("");
  const [loadingAi, setLoadingAi] = useState(false);

  const handleAskAi = async () => {
    setLoadingAi(true);
    setAiDescription(""); 
    const text = await askGeminiAboutCharacter(character);
    setAiDescription(text);
    setLoadingAi(false);
  };

  return (
    <>
      <Modal.Header>
        <Modal.Heading>{character.name}</Modal.Heading>
      </Modal.Header>

      <Modal.Body>
        <img
          src={character.image}
          className="w-full h-48 object-cover rounded-lg"
          alt={character.name}
        />
        <div className="grid grid-cols-2 gap-2 text-sm">
           <p><strong>Estado:</strong> {character.status}</p>
           <p><strong>Especie:</strong> {character.species}</p>
           <p><strong>Tipo:</strong> {character.type || "N/A"}</p>
           <p><strong>Género:</strong> {character.gender}</p>
           <p><strong>Origen:</strong> {character.origin.name}</p>
           <p><strong>Ubicación:</strong> {character.location.name}</p>
        </div>
        <p className="text-xs font-bold text-gray-500 mb-2 uppercase tracking-wider">
          Dev Raw Data:
        </p>
        <pre className="w-full bg-slate-950 text-green-400 p-4 rounded-lg text-xs font-mono border border-slate-800 overflow-y-auto max-h-60 whitespace-pre-wrap break-all shadow-inner">
          {JSON.stringify(character, null, 2)}
        </pre>
        {loadingAi && (
            <div className="mt-4 p-4 bg-gray-100 rounded-lg animate-pulse text-center text-sm text-gray-500">
                Consultando al multiverso...
            </div>
        )}
        {!loadingAi && aiDescription && (
            <div className="mt-4 p-3 bg-purple-50 border border-purple-200 rounded-lg text-sm italic text-gray-600">
                "{aiDescription}"
            </div>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button className="w-full" slot="close" variant="primary">
          Cerrar
        </Button>
        <Button onPress={handleAskAi} variant="primary">
          Preguntar a la IA
        </Button>
      </Modal.Footer>
    </>
  );
};