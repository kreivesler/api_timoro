const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes) => {
    class BillingCustomer extends Model {
        static associate(models){
            BillingCustomer.belongsTo(models.Company, {
                foreignKey: 'company_id'
            })
        }
    }

    BillingCustomer.init(
        {
            id: {
                type: DataTypes.UUID,
                primaryKey: true,
                defaultValue: DataTypes.UUIDV4
            },
            company_id: {
                type: DataTypes.UUID,
                allowNull: false
            },
            asaas_customer_id: {
                type: DataTypes.STRING,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: 'BillingCustomer',
            tableName: 'billing_customers',
            timestamps: true,
            underscored: true,
            indexes: [
                {fields: ['company_id','asaas_customer_id']}
            ]
        }
    )

    return BillingCustomer
}