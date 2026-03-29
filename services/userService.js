const users = []

function addUser(user) {
    users.push(user)
    return user
}

function findUserByName(nome) {
    return users.find(user => user.nome === nome)
}

function changePassword(nome, senhaAntiga, novaSenha) {
    const user = findUserByName(nome)

    if (!user) return 'usuario nao encontrado'

    if (user.senha !== senhaAntiga) return 'senha incorreta'

    user.senha = novaSenha
    return 'senha alterada'
}

function getUsers() {
    return users
}

module.exports = {
    addUser,
    findUserByName,
    changePassword,
    getUsers
}