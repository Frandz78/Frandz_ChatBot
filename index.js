require("dotenv").config();

const token = process.env.TOKEN_BOTTELE;
const options = { polling: true };
const frandzBot = require("./App/bot");
const bot = new frandzBot(token, options);

bot.getStarted();
bot.pollingErrorHandler();
bot.getSticker();
bot.getHelp();
bot.getQuotes();
bot.getNews();

console.log("Frandz Bot is running...");
