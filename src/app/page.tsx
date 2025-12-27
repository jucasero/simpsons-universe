import { Text } from "@atoms/Typography/Text";
import { CharacterCard } from "@organisms/CharacterCard/CharacterCard";
import { useCharacters } from "@/modules/characters/application/useCharacter";
import { SimpsonsApiRepository } from "@/modules/characters/infrastucture/SimpsonApiRepository";
import { styles } from "./styles";

export default function Home() {
  const { characters } = useCharacters(new SimpsonsApiRepository());

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <Text variant="h1">The Simpsons</Text>
          <Text variant="body">Meet the characters of Springfield</Text>
        </header>
        <div className={styles.grid}>
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      </div>
    </main>
  );
}
