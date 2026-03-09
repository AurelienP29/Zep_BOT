const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('echo')
        .setDescription('Pourquoi se créer une personnalité quand on peux juste répéter ?')
        .addStringOption(option =>
            option.setName('message')
                .setDescription('Message a répéter')
                .setRequired(true)
        ),

    async execute(interaction) {
        const text = interaction.options.getString('message');
        await interaction.reply({ content: `Qwak : ${text}`});
    }
}