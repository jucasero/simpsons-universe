import { config } from "@/config";
import { FetchHttpClient } from "@/shared/utils/FetchClient";
import type {
  Character,
  CharacterList,
  CharacterRepository,
} from "../domain/character";

export class SimpsonsApiRepository implements CharacterRepository {
  private readonly fetchCharacterClient = new FetchHttpClient(
    config.SIMPSON_API_URL,
  );

  async getAll() {
    const response =
      await this.fetchCharacterClient.get<CharacterList>("/characters");
    return response;
  }

  async getById(id: string) {
    return await this.fetchCharacterClient.get<Character>(`/character/${id}`);
  }
}
