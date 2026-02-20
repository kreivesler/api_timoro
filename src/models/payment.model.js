const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes)=> {
    class Payment extends Model  {
        static associate(models){
            Payment.belongsTo(models.Company, {
                foreignKey: 'company_id'
            })

            Payment.belongsTo(models.Subscription, {
                foreignKey: 'subscription_id'
            })
        }
    }

    Payment.init(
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
            subscription_id: {
                type: DataTypes.UUID,
                allowNull: false
            },
            asaas_payment_id: {
                type: DataTypes.STRING,
                allowNull: false
            },
            value: {
                type: DataTypes.DECIMAL(10,2),
                allowNull: false
            },
            status: {
                type: DataTypes.STRING,
                allowNull: false
            },
            due_date: {
                type: DataTypes.DATE,
                allowNull: false
            },
            invoice_url: {
                type: DataTypes.STRING
            },
            bank_slip_url: {
                type: DataTypes.STRING
            },
            paid_at: {
                type: DataTypes.STRING
            },
            billing_type: {
                type: DataTypes.STRING,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: 'Payment',
            tableName: 'payments',
            timestamps: true,
            underscored: true,
            indexes: [
                { fields: ['company_id', 'subscription_id', 'asaas_payment_id', 'status','due_date']}
            ]
        }
    )

    return Payment
}