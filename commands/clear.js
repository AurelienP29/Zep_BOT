const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('clear')
        .setDescription('Clear un nombre de message (ouais logique)')
        .addIntegerOption(option =>
            option.setName('amount')
                .setDescription('Nombre de message a clear (ouais toujours logique)')
                .setRequired(true)
                .setMaxValue(1)
                .setMaxValue(100)
        )
        .setDefaultMemberPermissions(PermissionFlagsBits.MessageManager),
    async execute(interaction) {
        const amount = interaction.options.getInteger('amount');
        const deleted = await interaction.channel.bulkDelete(amount, true);

        return interaction.reply({
            content: `${deleted.size} messages supprimés`,
            ephemeral: true
        });
    },
};