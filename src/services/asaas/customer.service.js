const asaas = require('../asaas/asaas.client')

module.exports = async function createCustomer(company) {
    const { data } = await asaas.post('/customers', {
        name: company.name,
        email: company.email,
        cpfCnpj: company.cnpj
    })

    return data
}