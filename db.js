import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config()
const sequelize = new Sequelize({
    password: process.env.DB_PASSPORT,
    port: process.env.DB_PORT,
    username: process.env.DB_USER,
    database: process.env.DB_NAME,
    host: process.env.DB_HOST,
    dialect: 'postgres'
});

console.log(process.env.DB_NAME)

try {
    await sequelize.authenticate();
    console.log("Conexão estabelecida com sucesso!");
} catch (error) {
    console.log("Erro ao conectar ao banco", error);
}
export default sequelize