import { Card } from "@atoms/Card/Card";
import { CharacterInfo } from "@molecules/CharacterInfo/CharacterInfo";
import Image from "next/image";
import type { Character } from "@/modules/characters/domain/character";
import { styles } from "./styles";

interface CharacterCardProps {
  character: Character;
}

export const CharacterCard = ({ character }: CharacterCardProps) => {
  return (
    <Card>
      <div className={styles.imageContainer}>
        <Image
          src={`https://cdn.thesimpsonsapi.com/500${character.portrait_path}`}
          alt={character.name}
          fill
          className={styles.image}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          priority={false}
        />
      </div>
      <CharacterInfo
        name={character.name}
        occupation={character.occupation}
        status={character.status}
        gender={character.gender}
      />
    </Card>
  );
};
