export default {
    name: 'say',
 async execute(interaction) {
        const message = interaction.options.getString('message');
        interaction.reply(message);
    },
};
