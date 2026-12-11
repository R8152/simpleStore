import express from 'express';
import ordersRoute from './routes/ordersRoute.js';
import productsRoute from './routes/productsRoute.js';
import usersRoute from './routes/usersRoute.js';

const app = express()
app.use(express.json())
app.get("/", (req, res) => {
    res.send("Online")
})
app.use("/auth", usersRoute)
app.use("/products", productsRoute)
app.use("/orders", ordersRoute)
app.use((req, res) => {
    res.send("Rota não encontrada")
})
app.listen(3000,()=> {
    console.log("Servidor rodando na http://localhost:5432")
})