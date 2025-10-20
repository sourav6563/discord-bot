import { REST, Routes } from "discord.js";

export const commands = [
  {
    name: "ping",
    description: "pong",
  },
];

export async function registerCommands(clientId, guildId, token) {
  const rest = new REST().setToken(token);

  try {
    console.log(
      `Started refreshing ${commands.length} application (/) commands.`
    );

    const data = await rest.put(
      Routes.applicationGuildCommands(clientId, guildId),
      { body: commands }
    );

    console.log(
      `Successfully reloaded ${data.length} application (/) commands.`
    );
    return data;
  } catch (error) {
    console.error(error);
    throw error;
  }
}
