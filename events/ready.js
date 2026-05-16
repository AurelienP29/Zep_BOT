const { Events } = require('discord.js');
const cron = require('node-cron');
const { AttachmentBuilder } = require('discord.js');
const { captureAlchemy } = require('../utils/alchemyScraper');

module.exports = {
    name: Events.ClientReady,
    once: true,
    execute(client) {
        console.log(`Prêt ! Connecté en tant que ${client.user.tag} 🤖`);

        cron.schedule('0 9 * * *', async () => {
            const channelId = '1480501734546735306';
            const channel = client.channels.cache.get(channelId);
            if (!channel) return;

            try {
                // DELETE ONLY BOT MESSAGE
                /*const messages = await channel.messages.fetch({limit: 50});

                const oldMessage = messages.find(m => {
                    if (m.author.id === client.user.id) {
                        return m.content.includes("Alchimie du jour :");
                    }
                    return false;
                });

                if (oldMessage) {
                    await oldMessage.delete();
                }*/

                // MASS DELETE
                await channel.bulkDelete(100, true);

                const imageBuffer = await captureAlchemy();
                const attachment = new AttachmentBuilder(imageBuffer, { name: 'alchemy.png' });
                await channel.send({ content: '@silent Alchimie du jour : ', files: [attachment] });
            } catch (err) {
                console.error("Erreur Cron Alchemy:", err);
            }
        }, {
            scheduled: true,
            timezone: "Europe/Paris"
        });
    },

};


