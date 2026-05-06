import { Events, ChannelType } from "discord.js";

export default {
  name: Events.MessageDelete,
  execute(message) {
    const log_channel = message.guild.channels.cache.find(
      (c) => c.name === "log" && c.type === ChannelType.GuildText,
    );
    log_channel
      ?.send(
        `Mensagem deletada: "${message.content}" por ${message.author?.username}`,
      )
      .catch(console.error);
  },
};
