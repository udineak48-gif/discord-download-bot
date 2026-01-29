require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
  ],
});

client.once("ready", () => console.log("✅ Bot Online!"));

client.on("messageCreate", async (msg) => {
  if (msg.author.bot) return;

  if (msg.content.toLowerCase() === "!free") {
    const url = process.env.FREE_MAP_URL;

    const embed = new EmbedBuilder()
      .setTitle("🗺️ Free Asset Map")
      .setDescription("Kalau mau free asset map, tekan tombol di bawah untuk download.");

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setLabel("⬇️ DOWNLOAD")
        .setStyle(ButtonStyle.Link)
        .setURL(url || "https://example.com")
    );

    await msg.channel.send({ embeds: [embed], components: [row] });
  }
});

client.login(process.env.DISCORD_TOKEN);