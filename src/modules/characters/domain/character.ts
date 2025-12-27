export interface CharacterList {
  count: number;
  next: string | null;
  prev: string | null;
  pages: number;
  results: Character[];
}

export interface Character {
  id: number;
  age: number;
  birthdate: string;
  gender: string;
  name: string;
  occupation: string;
  portrait_path: string;
  phrases: string[];
  status: string;
}

export interface CharacterRepository {
  getAll(): Promise<CharacterList | null>;
  getById(id: string): Promise<Character | null>;
}
