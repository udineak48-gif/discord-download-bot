require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");

const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = process.env.CHANNEL_ID;
const FREE_MAP_URL = process.env.FREE_MAP_URL;

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once("ready", async () => {
  console.log(`✅ Online sebagai ${client.user.tag}`);

  const channel = await client.channels.fetch(CHANNEL_ID);

  // ✅ Cari pesan bot terakhir dan hapus (biar gak double)
  const messages = await channel.messages.fetch({ limit: 5 });

  messages.forEach((m) => {
    if (m.author.id === client.user.id) {
      m.delete().catch(() => {});
    }
  });

  // ✅ Embed
  const embed = new EmbedBuilder()
    .setTitle("🗺️ Free Asset Map")
    .setDescription("Tekan tombol di bawah untuk download gratis.")
    .setFooter({ text: "DN FREE ASSET MAP" });

  // ✅ Button
  const row = new ActionRowBuilder().addComponents(
    new ButtonBuilder()
      .setLabel("⬇️ DOWNLOAD SEKARANG")
      .setStyle(ButtonStyle.Link)
      .setURL(FREE_MAP_URL)
  );

  // ✅ Kirim pesan baru
  await channel.send({
    embeds: [embed],
    components: [row],
  });

  console.log("✅ Tombol download terkirim tanpa double!");
});

client.login(TOKEN);
