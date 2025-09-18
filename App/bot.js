const telegramBot = require("node-telegram-bot-api");
const commands = require("../libs/commands");
const guideTextMessage = require("../libs/guideTextMessage");

class frandzBot extends telegramBot {
  constructor(token, options) {
    super(token, options);
    this.on("message", (data) => {
      console.log(
        `Invalid Message from ${data.from.first_name}: ${data.text} `
      );
      const isValidComand = Object.values(commands).some(
        (cmd) => cmd === data.text
      );

      // options for inline keyboard
      const options = {
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: "User Guide",
                callback_data: "go_to_guide",
              },
            ],
          ],
        },
      };

      if (!isValidComand) {
        this.sendMessage(
          data.from.id,
          "Invalid command. Type !help to see the menu.",
          options
        );
        this.on("callback_query", (callback) => {
          const msg = callback.data;
          if (msg === "go_to_guide") {
            console.log("MSG", msg);
            this.sendMessage(data.from.id, guideTextMessage);
          }
        });
      }
    });
  }

  //   listener respon start
  getStarted() {
    this.on("message", (msg) => {
      if (msg.text === commands.start) {
        this.sendMessage(
          msg.from.id,
          "Welcome to Frandz Chatbot!\n\nType !help to see the menu."
        );
        console.log(msg);
      }
    });
  }

  //   listener error handler
  pollingErrorHandler() {
    this.on("polling_error", (err) => {
      console.log(`[polling_error] ${err.code}: ${err.message} `);
    });
  }

  // help method for list menu
  getHelp() {
    this.onText(commands.help, (msg) => {
      const listMenu = {
        "!quotes": "Show random quotes",
        "!news": "Show latest news in Indonesia",
      };

      this.sendMessage(
        msg.from.id,
        `List Menu:\n${Object.entries(listMenu)
          .map(([cmd, desc]) => `${cmd} - ${desc}`)
          .join("\n")}`
      );
    });
  }

  // listener respon sticker
  getSticker() {
    this.on("sticker", (msg) => {
      this.sendMessage(msg.from.id, msg.sticker.emoji);
    });
  }

  // method quotes kanye west listener
  getQuotes() {
    this.onText(commands.quotes, async (msg) => {
      const quotesAPI = "https://api.kanye.rest/";
      const fetchQuotes = await fetch(quotesAPI);
      const { quote } = await fetchQuotes.json();

      console.log(quote);
      console.log(msg);
      this.sendMessage(msg.from.id, `Quotes:\n"${quote}"`);
    });
  }

  // method news listener
  getNews() {
    this.onText(commands.news, async (data) => {
      const newsAPI = "https://jakpost.vercel.app/api/category/indonesia";

      this.sendMessage(data.from.id, "Tunggu sebentar...");

      try {
        const fetchNews = await fetch(newsAPI);
        const response = await fetchNews.json();
        const maxNews = 5;

        for (let i = 0; i < maxNews; i++) {
          const news = response.posts[i];
          const { title, image, headline } = news;
          this.sendPhoto(data.from.id, image, {
            caption: `Judul: ${title}\n\nHeadline: ${headline}`,
          });
        }
      } catch (error) {
        console.error(error);
      }
    });
  }
}

module.exports = frandzBot;
