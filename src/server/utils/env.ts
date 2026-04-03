const envKeys = {
  DISCORD_BOT_TOKEN: 'string',
  GUILD_ID: 'string',
}

function loadEnvData() {
  const rawEnv = LoadResourceFile('mps-discord-ace-perms', '.env');
  const lines = rawEnv.split('\n');
  const envVariables: Record<string, string | number> = {};

  for (const line of lines) {
    const trimmedLine = line.trim();
    if (!trimmedLine || !trimmedLine.includes('=')) continue;

    const firstEqIndex = trimmedLine.indexOf('=');
    const key = trimmedLine.substring(0, firstEqIndex).trim();
    let value = trimmedLine.substring(firstEqIndex + 1).trim();

    const targetType = envKeys[key as keyof typeof envKeys];
    if (!targetType) continue;

    // sanity check, never know
    if ((value.startsWith('"') && value.endsWith('"')) || (value.startsWith("'") && value.endsWith("'"))) {
      value = value.slice(1, -1);
    }

    if (targetType === 'number') {
      const numericValue = Number(value);
      envVariables[key] = isNaN(numericValue) || value === '' ? value : numericValue;
    } else {
      envVariables[key] = value;
    }
  }

  return envVariables;
}

export default loadEnvData();
