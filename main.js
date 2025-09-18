const telegramBot = require("node-telegram-bot-api");
require("dotenv").config();

const token = process.env.TOKEN_BOTTELE;
const bot = new telegramBot(token, { polling: true });

bot.on("message", (msg) => {
  // if (
  //   msg.text.toLocaleLowerCase() === "hello" ||
  //   msg.text.toLocaleLowerCase() === "hi" ||
  //   msg.text.toLocaleLowerCase() === "hey" ||
  //   msg.text.toLocaleLowerCase() === "hallo" ||
  //   msg.text.toLocaleLowerCase() === "halo" ||
  //   msg.text.toLocaleLowerCase() === "hai" ||
  //   msg.text.toLocaleLowerCase() === "hy"
  // ) {
  //   bot.sendMessage(msg.from.id, "Hello There!");
  // }

  if (msg.text === "/start") {
    bot.sendMessage(
      msg.from.id,
      "Welcome to Frandz Chatbot!\n\nType !help to see the menu."
    );
    console.log(msg);
  }

  // else {
  //   bot.sendMessage(msg.from.id, "need help?");
  // }
});

bot.on("polling_error", (err) => {
  console.log(`[polling_error] ${err.code}: ${err.message} `);
});

// listener respon sticker
bot.on("sticker", (msg) => {
  //console.log(msg);
  bot.sendMessage(msg.from.id, msg.sticker.emoji);
});

// regex listener

// Hello
bot.onText(/^!help$/, (msg) => {
  const listMenu = {
    "!quotes": "Show random quotes",
    "!news": "Show latest news in Indonesia",
  };
  bot.sendMessage(
    msg.from.id,
    `List Menu:\n${Object.entries(listMenu)
      .map(([cmd, desc]) => `${cmd} - ${desc}`)
      .join("\n")}`
  );
});

// Quotes Kanye West
bot.onText(/^!quotes$/, async (msg) => {
  const quotesAPI = "https://api.kanye.rest/";
  const fetchQuotes = await fetch(quotesAPI);
  const { quote } = await fetchQuotes.json();

  console.log(quote);
  console.log(msg);
  bot.sendMessage(msg.from.id, `Quotes:\n"${quote}"`);
});

// Berita Indonesia
bot.onText(/^!news$/, async (data) => {
  const newsAPI = "https://jakpost.vercel.app/api/category/indonesia";
  bot.sendMessage(data.from.id, "Tunggu sebentar...");
  try {
    const fetchNews = await fetch(newsAPI);
    const response = await fetchNews.json();
    const maxNews = 5;

    for (let i = 0; i < maxNews; i++) {
      const news = response.posts[i];
      const { title, image, headline } = news;
      bot.sendPhoto(data.from.id, image, {
        caption: `Judul: ${title}\n\nHeadline: ${headline}`,
      });
    }
  } catch (error) {
    console.error(error);
  }
});
