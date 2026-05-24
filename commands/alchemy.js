const { SlashCommandBuilder, AttachmentBuilder } = require('discord.js');
const { captureAlchemy } = require('../utils/alchemyScraper');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('alchemy')
        .setDescription('Affiche la table d\'alchimie du jour'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const channel = interaction.channel;

            /*const messages = await channel.messages.fetch({ limit: 100 });

            const oldMessage = messages.find(m => {
                if (m.author.id === interaction.client.user.id) {
                    const match = m.content.includes("Alchimie du jour :");
                    return match;
                }
                return false;
            });

            if (oldMessage) {
                await oldMessage.delete();
                console.log("Ancien message supprimé via la commande /alchemy");
            }*/


            const imageBuffer = await captureAlchemy();
            const attachment = new AttachmentBuilder(imageBuffer, { name: 'alchemy.png' });
            await interaction.editReply({ content: 'Alchimie du jour :', files: [attachment] });
        } catch (error) {
            console.error(error);
            await interaction.editReply("Erreur lors de la récupération de l'image.");
        }
    },
};