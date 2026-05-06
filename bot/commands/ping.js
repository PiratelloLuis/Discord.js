export default {
    name: 'ping',
    async execute(interaction) {
        const latency = Date.now() - interaction.createdTimestamp;
        await interaction.reply(`Pong! 🏓 Latência: **${latency}ms** | WebSocket: **${interaction.client.ws.ping}ms**`);
    },
};
