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
  getAll(): Promise<Character[]>;
  getById(id: string): Promise<Character | null>;
}
