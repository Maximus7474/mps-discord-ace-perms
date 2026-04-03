export class PlayerClass {
  private static players = new Map<number, PlayerClass>();

  readonly source: number;
  public roles: string[] = [];
  public loaded: boolean = false;

  private constructor(source: number) {
    this.source = source;
  }

  static async addPlayer(source: number): Promise<PlayerClass> {
    const instance = new PlayerClass(source);
    
    this.players.set(source, instance);

    await instance.loadRoles();
    
    instance.loaded = true;
    return instance;
  }

  static get(source: number): PlayerClass | undefined {
    return this.players.get(source);
  }

  static removePlayer(source: number) {
    this.players.delete(source);
  }

  private async loadRoles() {
    try {
      const discordId = getPlayerIdentifiers(this.source).find(id => id.includes('discord'))?.split(':')[1];
      
      if (!discordId) {
        this.roles = [];
        return;
      }
    } catch (err) {
      console.error(`Failed to load roles for ${this.source}:`, err);
    }
  }

  hasRole(roleName: string): boolean {
    return this.roles.includes(roleName);
  }
}
