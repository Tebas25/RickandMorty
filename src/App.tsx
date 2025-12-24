import { Button, Card, Input, Modal } from '@heroui/react';
import { useCharacters } from './hooks/useCharacters';
import { useState } from 'react';
import { getCharacter } from './hooks/getCharacter';
import { CharacterModalContent } from './components/CharacterModal'; 

function App() {
  const { characters } = useCharacters();
  const { character: searchCharacter, handleSearchCharacter } = getCharacter(); 
  const [searchId, setSearchId] = useState("");

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Rick & Morty</h1>
        <div className="flex gap-2">
          <Input 
            placeholder="Buscar ID..." 
            value={searchId} 
            onChange={(e) => setSearchId(e.target.value)} 
            className="w-40"
          />
          <Modal>
            <Button onPress={() => handleSearchCharacter(searchId)}>Buscar</Button>
            {searchCharacter ? (
              <Modal.Backdrop>
                <Modal.Container>
                  <Modal.Dialog className="sm:max-w-[360px]">
                    <Modal.CloseTrigger />
                    <CharacterModalContent character={searchCharacter} />
                  </Modal.Dialog>
                </Modal.Container>
              </Modal.Backdrop>
            ) : (
                <Modal.Backdrop>
                    <Modal.Container>
                        <Modal.Dialog>
                            <Modal.Header>Error</Modal.Header>
                            <Modal.Body>Personaje no encontrado</Modal.Body>
                            <Modal.Footer><Button slot="close">Cerrar</Button></Modal.Footer>
                        </Modal.Dialog>
                    </Modal.Container>
                </Modal.Backdrop>
            )}
          </Modal>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {characters.map((char) => (
          <Card key={char.id} className="w-full hover:scale-105 transition-transform">
            <img src={char.image} alt={char.name} className="w-full h-48 object-cover" />
            <Card.Header>
              <Card.Title>{char.name}</Card.Title>
              <Card.Description>
                <Modal>
                  <Button variant="secondary" size="sm">Ver detalle</Button>
                  <Modal.Backdrop>
                    <Modal.Container>
                      <Modal.Dialog className="sm:max-w-[360px]">
                        <Modal.CloseTrigger />
                        <CharacterModalContent character={char} />
                      </Modal.Dialog>
                    </Modal.Container>
                  </Modal.Backdrop>
                </Modal>

              </Card.Description>
            </Card.Header>
          </Card>
        ))}
      </div>
  </div>
  )
}

export default App