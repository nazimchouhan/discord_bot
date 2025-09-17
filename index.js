const {Client,GatewayIntentBits } =require("discord.js");
require("dotenv").config();


const client = new Client({intents: [GatewayIntentBits.Guilds,GatewayIntentBits.GuildMessages,GatewayIntentBits.MessageContent]});

// client.on(Events.ClientReady, readyClient => {
//   console.log(`Logged in as ${readyClient.user.tag}!`);
// });

client.on("messageCreate",(message)=>{
    console.log("mssg stop here");
    console.log(message.content);
    if(message.author.bot){
        return;
    }
    message.reply({
        content: "hi from bot"

    })
    
});
client.on("interactionCreate",(interaction)=>{
    interaction.reply("Pong");
})

client.login(process.env.DISCORD_TOKEN);