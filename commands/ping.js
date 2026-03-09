const { SlashCommandBuilder } = require('discord.js')

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ping')
        .setDescription('Répond avec Pong (j\'aime l\'humour)'),
    async execute(interaction) {
        await interaction.reply('Pong !')
    }
}