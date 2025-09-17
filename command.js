const { REST, Routes } = require("discord.js");


const commands = [
    {
        name: 'ping',
        description: 'Replies with Pong!',
    },
];

const rest = new REST({ version: '10' }).setToken("MTQxNzkwOTI3NDExMzIxNjU1Mw.GJ6G0J.c84hh9126O5T5btHj6yDW6nCS9vefc-D8CJUWc");

async function registerCommands() {
    try {
        console.log('Started refreshing application (/) commands.');

        await rest.put(
            Routes.applicationCommands("1417909274113216553"),
            { body: commands }
        );

        console.log('Successfully reloaded application (/) commands.');
    } catch (error) {
        console.error(error);
    }
}


registerCommands();


