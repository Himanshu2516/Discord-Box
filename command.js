const { REST, Routes } = require('discord.js');

const commands = [
  {
    name: 'create',
    description: 'create your URL',
  },
];

const rest = new REST({ version: '10' }).setToken("MTQ4MjI0NjE2OTMzMjY3ODgxNw.GJSL5y.XbYZDap0aVJBqpCMoraZJzro1suklyY6uPL_qQ");

//command register krne ka kaam :
(async () => {
try {
  console.log('Started refreshing application (/) commands.');

  await rest.put(Routes.applicationCommands("1482246169332678817"), { body: commands });

  console.log('Successfully reloaded application (/) commands.');
} catch (error) {
  console.error(error);
}
})();