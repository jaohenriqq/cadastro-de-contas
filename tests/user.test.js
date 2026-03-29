const userService = require('../services/userService')

describe('Testes do sistema de usuários', () => {

    beforeEach(() => {
        // limpa lista antes de cada teste
        userService.getUsers().length = 0
    })

    test('1. Cadastrar usuário', () => {
        const user = { nome: 'joao', email: 'chupeta@gmail.com', senha: '123' }
        expect(userService.addUser(user)).toEqual(user)
    })

    test('2. Verificar se usuário foi adicionado', () => {
        userService.addUser({ nome: 'Ana', email: 'ana@gmail.com', senha: '123' })
        expect(userService.getUsers().length).toBe(1)
    })

    test('3. Buscar usuário existente', () => {
        userService.addUser({ nome: 'Carlos', email: 'c@gmail.com', senha: '123' })
        expect(userService.findUserByName('Carlos').nome).toBe('Carlos')
    })

    test('4. Buscar usuário inexistente', () => {
        expect(userService.findUserByName('João')).toBeUndefined()
    })

    test('5. Alterar senha com sucesso', () => {
        userService.addUser({ nome: 'Maria', email: 'm@gmail.com', senha: '123' })
        expect(userService.changePassword('Maria', '123', '456')).toBe('senha alterada')
    })

    test('6. Não alterar senha com senha errada', () => {
        userService.addUser({ nome: 'Lucas', email: 'l@gmail.com', senha: '123' })
        expect(userService.changePassword('Lucas', '000', '456')).toBe('senha incorreta')
    })

    test('7. Alterar senha de usuário inexistente', () => {
        expect(userService.changePassword('Pedro', '123', '456')).toBe('usuario nao encontrado')
    })

    test('8. Conferir se senha foi realmente alterada', () => {
        userService.addUser({ nome: 'Julia', email: 'j@gmail.com', senha: '123' })
        userService.changePassword('Julia', '123', '999')
        expect(userService.findUserByName('Julia').senha).toBe('999')
    })

    test('9. Adicionar múltiplos usuários', () => {
        userService.addUser({ nome: 'A', email: 'a@gmail.com', senha: '1' })
        userService.addUser({ nome: 'B', email: 'b@gmail.com', senha: '2' })
        expect(userService.getUsers().length).toBeGreaterThan(1)
    })

    test('10. Nome do usuário contém texto', () => {
        userService.addUser({ nome: 'Fernanda', email: 'f@gmail.com', senha: '123' })
        expect(userService.findUserByName('Fernanda').nome).toContain('Fern')
    })

})