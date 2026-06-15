const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent,], }); //intents : kya permission de rhe h , guilds meansa ki ham kis trha ki permission de rhe h

client.on("messageCreate", (message) => {
    if(message.author.bot) return;
    if(message.content.startsWith("create")){
        const url = message.content.split("create")[1];
        return message.reply({
            content: "Generating short ID for " + url,
        });
    }
    message.reply({
        content: "Hi from bot",
    });
    console.log(message.content);
});

client.on("interactionCreate", (interaction) => {
    console.log(interaction);
    interaction.reply("pong!!");
});

client.login(
    "MTQ4MjI0NjE2OTMzMjY3ODgxNw.GJSL5y.XbYZDap0aVJBqpCMoraZJzro1suklyY6uPL_qQ"
);