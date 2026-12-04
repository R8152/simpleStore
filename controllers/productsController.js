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
        const product = await user.query('SELECT * FROM products WHERE id = $1', [id])
        return res.status(200).send(products.rows)
    } catch (error) {
        return res.status(500).send("Erro na requisição", error)
    }
}
const createProduct = async(req, res) => {
    try {
        const {name, description, price, stock, active} = req.body
        const products = await user.query('INSERT INTO products (name, description, price, stock, active) VALUES $1, $2, $3, $4, $5', [name, description, price, stock, active])
        return res.status(201).send(products.rows)
    } catch (error) {
        return res.status(500).send("Erro na requisição", error)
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