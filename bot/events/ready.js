import { Events } from 'discord.js';

export default {
    name: Events.ClientReady,
    once: true,
    execute(readyClient) {
        console.log(`Logged as ${readyClient.user.tag}!`);
    },
};
