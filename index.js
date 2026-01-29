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
const CHANNEL_ID = process.env.CHANNEL_ID; // angka channel id
const FREE_MAP_URL = process.env.FREE_MAP_URL; // link release/tag atau direct download

if (!TOKEN) console.log("❌ DISCORD_TOKEN belum di-set di environment.");
if (!CHANNEL_ID) console.log("❌ CHANNEL_ID belum di-set di environment.");
if (!FREE_MAP_URL) console.log("⚠️ FREE_MAP_URL belum di-set (tombol akan pakai example.com).");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent, // penting biar !free kebaca
  ],
});

client.once("ready", async () => {
  console.log(`✅ Online sebagai ${client.user.tag}`);
  console.log(`CHANNEL_ID: ${CHANNEL_ID}`);

  // Auto kirim pesan pas bot online
  try {
    const ch = await client.channels.fetch(CHANNEL_ID);
    if (!ch) {
      console.log("❌ Channel tidak ketemu. Cek CHANNEL_ID bener atau bot ada di server itu.");
      return;
    }
    await ch.send("✅ Bot sudah online! Ketik `!free` untuk tombol download.");
    console.log("✅ Pesan test terkirim ke channel.");
  } catch (err) {
    console.log("❌ Gagal kirim pesan ke channel. Biasanya karena Missing Access/Permissions/ID salah.");
    console.log(err);
  }
});

client.on("messageCreate", async (msg) => {
  if (msg.author.bot) return;

  // command: !free
  if (msg.content.trim().toLowerCase() === "!free") {
    try {
      const embed = new EmbedBuilder()
        .setTitle("🗺️ Free Asset Map")
        .setDescription("Kalau mau free asset map, tekan tombol di bawah untuk download.");

      const row = new ActionRowBuilder().addComponents(
        new ButtonBuilder()
          .setLabel("⬇️ DOWNLOAD")
          .setStyle(ButtonStyle.Link)
          .setURL(FREE_MAP_URL || "https://example.com")
      );

      await msg.channel.send({ embeds: [embed], components: [row] });
    } catch (err) {
      console.log("❌ Error saat kirim !free:");
      console.log(err);
    }
  }
});

client.login(TOKEN);
