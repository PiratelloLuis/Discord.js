export default {
  name: "calc",
  async execute(interaction) {
    const num1 = interaction.options.getNumber("num1");
    const num2 = interaction.options.getNumber("num2");
    const op = interaction.options.getString("operacao");
    let result;
    switch (op) {
      case "+":
        result = num1 + num2;
        break;
      case "-":
        result = num1 - num2;
        break;
      case "*":
        result = num1 * num2;
        break;
      case "/":
        result = num1 / num2;
    }
    interaction.reply(`${num1} ${op} ${num2} = ${result}`);
  },
};
