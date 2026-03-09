const { SlashCommandBuilder, AttachmentBuilder } = require('discord.js');
const { captureAlchemy } = require('../utils/alchemyScraper');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('alchemy')
        .setDescription('Affiche la table d\'alchimie du jour'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const imageBuffer = await captureAlchemy();
            const attachment = new AttachmentBuilder(imageBuffer, { name: 'alchemy.png' });
            await interaction.editReply({ content: 'Alchimie du jour :', files: [attachment] });
        } catch (error) {
            console.error(error);
            await interaction.editReply("Erreur lors de la récupération de l'image.");
        }
    },
};