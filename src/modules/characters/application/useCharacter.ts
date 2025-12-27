import { use } from "react";
import type { CharacterRepository } from "../domain/character";

export function useCharacters(repo: CharacterRepository) {
  const response = use(repo.getAll());

  return { characters: response?.results || [] };
}
