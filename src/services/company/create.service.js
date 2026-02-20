const db = require('../../models')
const AppError = require('../../utils/error.utils')
const createCustomerAsaas = require('../asaas/customer.service')
const createSubscription = require('../subscription/create.service')

module.exports = async function createCompany(data) {
    const company = await db.Company.create(data)

    if(!company){
        throw new AppError('Company not created', 400)
    }

    const customer = await createCustomerAsaas({ 
        name: company.name,
        email: company.email,
        cpfCnpj: company.cnpj
    })
    
    await company.update({ asaas_customer_id: customer.id })

    await createSubscription(company.id, data.plan_id)

    return company
}