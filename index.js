require("dotenv").config();

const {
  Client,
  GatewayIntentBits,
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
} = require("discord.js");

// ✅ Ambil dari Railway Variables
const TOKEN = process.env.DISCORD_TOKEN;
const CHANNEL_ID = process.env.CHANNEL_ID;
const FREE_MAP_URL = process.env.FREE_MAP_URL;

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

client.once("ready", async () => {
  console.log(`✅ Online sebagai ${client.user.tag}`);

  try {
    const channel = await client.channels.fetch(CHANNEL_ID);

    // ✅ Hapus pesan bot lama biar gak double
    const messages = await channel.messages.fetch({ limit: 5 });

    messages.forEach((m) => {
      if (m.author.id === client.user.id) {
        m.delete().catch(() => {});
      }
    });

    // ✅ Embed cantik + aturan jelas
    const embed = new EmbedBuilder()
      .setTitle("🗺️ Free Asset Map Pack")
      .setDescription(
        "**FREE ASSET MAP**\n" +
          "Silakan download & pakai untuk bikin map kamu.\n\n" +
          "❌ **DILARANG diperjualbelikan / reupload untuk dijual.**\n" +
          "Kalau ketahuan jual ulang, akses akan diblokir.\n\n" +
          "**Cara pakai:**\n" +
          "1) Klik tombol **DOWNLOAD**\n" +
          "2) Extract file (ZIP/RAR)\n" +
          "3) Import ke Roblox Studio / project kamu\n" +
          "4) Jika error, chat admin\n"
      )
      .addFields(
        {
          name: "📌 Lisensi",
          value: "Free digunakan untuk project, NO RESELL / NO REUPLOAD jual",
          inline: false,
        },
        {
          name: "🆘 Bantuan",
          value: "Kalau link error / gagal download, tag admin.",
          inline: false,
        }
      )
      .setFooter({ text: "DN FREE ASSET MAP • Enjoy & be fair" });

    // ✅ Button Download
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

    console.log("✅ Pesan Free Asset Map berhasil dikirim!");
  } catch (err) {
    console.log("❌ Error:", err);
  }
});

client.login(TOKEN);
