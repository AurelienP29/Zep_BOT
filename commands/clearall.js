const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('clearall')
        .setDescription('Supprime TOUS les messages')
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
    async execute(interaction) {
        const newChannel = await interaction.channel.clone();
        await newChannel.setPosition(interaction.channel.position);
        await interaction.channel.delete();
        await newChannel.send("Salon tout propre !");
    },
};
