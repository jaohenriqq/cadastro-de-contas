const userService = require('../services/userService')

function createUser(data) {
    return userService.addUser(data)
}

function searchUser(nome) {
    return userService.findUserByName(nome)
}

function updatePassword(nome, senhaAntiga, novaSenha) {
    return userService.changePassword(nome, senhaAntiga, novaSenha)
}

module.exports = {
    createUser,
    searchUser,
    updatePassword
}