import client from '../db.js'

const getOrder = async(req, res) => {
    try {
        const order = await client.query("SELECT * FROM orders;")
        return res.status(200).send(order.rows)
    } catch (error) {
        return res.status(500).send("erro");
    }
}
const getOrderbyId = async(req, res) => {
    try {
        console.log("Iniciou a requisição getOrderbyId")
        const {id} = req.params
        const order = await client.query("SELECT * FROM orders WHERE id = $1", [id])
        console.log(order)
        return res.status(200).send(result)
    } catch (error) {
        return res.status(500).send({mensagem: "Erro na requisição", error: error.message})
    }
}
const createOrder = async(req, res) => {
    try {
        const {userID, productID, quantity, unitPrice} = req.body
        const order = await client.query("INSERT INTO orders ({userID, productID, quantity, unitPrice) VALUES ($1, $2, $3, $4);", [userID, productID, quantity, unitPrice])
        return res.status(201).send(order.rows);
    } catch (error) {
        return res.status(500).json({
            mensagem: "Erro de gravação da ordem",
            erro_real: error.message
        })
    }
}
export {getOrder, getOrderbyId, createOrder}