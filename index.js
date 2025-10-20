import { Client, Events, GatewayIntentBits } from "discord.js";
import { commands, registerCommands } from "./command.js";
import dotenv from "dotenv";
dotenv.config();

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

// When the client is ready, run this code
client.once(Events.ClientReady, async () => {
  console.log(`Logged in as ${client.user.tag}!`);

  await registerCommands(
    process.env.CLIENT_ID,
    process.env.GUILD_ID,
    process.env.DISCORD_TOKEN
  );
});

// Handle slash commands
client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand()) return;

  if (interaction.commandName === "ping") {
    await interaction.reply("pong");
  }
});

// Handle regular messages
client.on(Events.MessageCreate, async (message) => {
  // Ignore messages from bots to prevent loops
  if (message.author.bot) return;

  // Reply to any message
  await message.reply("hey welcome to sourav server");
});

client.login(process.env.DISCORD_TOKEN);
//thanks
