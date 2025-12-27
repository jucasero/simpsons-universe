import { use } from "react";
import type { CharacterRepository } from "../domain/character";

export function useCharacters(repo: CharacterRepository) {
  const characters = use(repo.getAll());

  return { characters };
}
