import "dotenv/config";
import { REST, Routes } from "discord.js";

const TOKEN = process.env.TOKEN;
const CLIENT_ID = process.env.CLIENT_ID;
const GUILD_ID = process.env.GUILD_ID;

const commands = [
  {
    name: "ping",
    description: "Replies with pong", //Array com um objeto com nome e descrição para criar comandos
  },
  {
    name: "say",
    description: "Repete uma mensagem",
    options: [
      {
        name: "message",
        description: "Mensagem a repetir",
        type: 3, // tipo 3 = STRING
        required: true,
      },
    ],
  },
  {
    name: "calc",
    description: "Calcula uma operação",
    options: [
      {
        name: "num1",
        description: "Primeiro número",
        type: 10,
        required: true,
      }, // tipo 10 = NUMBER
      { name: "num2", description: "Segundo número", type: 10, required: true },
      {
        name: "operacao",
        description: "Operação",
        type: 3, // STRING com choices
        required: true,
        choices: [
          { name: "Soma", value: "+" },
          { name: "Subtração", value: "-" },
          { name: "Multiplicação", value: "*" },
          { name: "Divisão", value: "/" },
        ],
      },
    ],
  },
];

const rest = new REST({ version: 10 }).setToken(TOKEN); //Cria uma instancia de Rest para acessar a api discord

try {
  console.log("Started refreshing application (/) commands.");

  await rest.put(Routes.applicationGuildCommands(CLIENT_ID, GUILD_ID), {
    body: commands,
  });
} catch (error) {
  console.error(error);
}
