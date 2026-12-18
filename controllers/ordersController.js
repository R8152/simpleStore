import sequelize from '../db.js'

const getOrder = async(req, res) => {
    try {
        const order = await order.findAll()
        return res.status(200).send(order)
    } catch (error) {
        return res.status(500).send("erro");
    }
}
const getOrderbyId = async(req, res) => {
    try {
        console.log("Iniciou a requisição getOrderbyId")
        const {id} = req.params
        const order = await order.findByPk(id)
        console.log(order)
        return res.status(200).send(order)
    } catch (error) {
        return res.status(500).send({mensagem: "Erro na requisição", error: error.message})
    }
}
const createOrder = async(req, res) => {
    try {
        const {userID, productID, quantity, unitPrice} = req.body
        const newOrder = await order.create({userID, productID, quantity, unitPrice})
        return res.status(201).send(newOrder);
    } catch (error) {
        return res.status(500).json({
            mensagem: "Erro de gravação da ordem",
            erro_real: error.message
        })
    }
}
export {getOrder, getOrderbyId, createOrder}