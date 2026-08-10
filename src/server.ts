import "dotenv/config";
import { app } from "./app";

const portaConfigurada = Number(process.env.PORT);
const porta = Number.isInteger(portaConfigurada) && portaConfigurada > 0
  ? portaConfigurada
  : 3333;

app.listen(porta, () => {
  console.log(`Servidor executando em http://localhost:${porta}`);
});
