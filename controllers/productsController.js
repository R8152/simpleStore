const getProducts = async(req, res) => {
    try {
        return res.status(200).send("Busca todos os produtos")
    } catch (error) {
        return res.status(500).send("Erro na requisição", error)
    }
}
const getProductById = async(req, res) => {
    try {
        const {id} = req.params
        const product = await product.findByPk(id)
        return res.status(200).send("Busca 1 produto pelo ID")
    } catch (error) {
        return res.status(500).send("Erro na requisição", error)
    }
}
const createProduct = async(req, res) => {
    try {
        const {name, description, price, stock, active} = req.body
        const newProduct = await product.create({name, description, price, stock, active})
        return res.status(201).send(newProduct)
    } catch (error) {
        console.log(error)
        return res.status(500).send("Erro na requisição", error.message)
    }
}
const updateProduct = async(req, res) => {
    try {
        return res.status(200).send("Altera 1 produto")
    } catch (error) {
        return res.status(500).send("Erro na requisição", error.message)

    }
}
const deleteProduct = async(req, res) => {
    try {
        return res.status(200).send("Deleta 1 produto")
    } catch (error) {
        return res.status(500).send("Erro na requisição", error.message)
    }
}
export {
    getProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
}