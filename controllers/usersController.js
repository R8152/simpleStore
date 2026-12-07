const registerUser = async(req, res) => {
    const {name, email, role} = req.body
    if (!name || !email || !role){
        res.status(400).send({mensagem: "Verifique os campos obrigatórios!"})
    }
    try{
        const userCreated = await usersServices.registerUser({name, email, role})
        res.status(201).send({mensagem: "Usuário criado com sucesso!"})
    }
    catch(error){
        res.status(500).send({mensagem:"Erro ao criar usuário", error: error.message})
    }
}
const loginUser = async(req, res) => {
    const {name, email} = req.body
    if (!name || !email){
        res.status(400).send({mensagem: "Verifique os campos obrigatórios"})
    }
    try {
        const user = await usersServices.loginUser({name, email})
        res.status(200).send({mensagem: "Login realizado com sucesso"})
    } catch (error) {
       res.status(500).send({mensagem: "Erro ao fazer login", error: error.message}) 
    }
}

export {
    registerUser,
    loginUser
}