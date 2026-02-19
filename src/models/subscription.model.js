const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes)=>{
    class Subscription extends Model {
        static associate(models){
            Subscription.belongsTo(models.Company, {
                foreignKey: 'company_id'
            })

            Subscription.hasMany(models.Payment, {
                foreignKey: 'subscription_id'
            })

            Subscription.belongsTo(models.Plan, {
                foreignKey: 'plan_id'
            })
        }
    }

    Subscription.init(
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
            plan_id: {
                type: DataTypes.UUID,
                allowNull: false
            },
            price: {
                type: DataTypes.DECIMAL(10,2),
                allowNull: false
            },
            billing_cycle: {
                type: DataTypes.ENUM('monthly','yearly'),
                allowNull: false
            },
            status: {
                type: DataTypes.STRING,
                allowNull: false
            },
            started_at: {
                type: DataTypes.DATE,
                defaultValue: DataTypes.NOW
            },
            next_due_date: {
                type: DataTypes.DATEONLY,
                allowNull: false
            },
            asaas_subscription_id: {
                type: DataTypes.STRING,
                allowNull: true
            }
        },
        {
            sequelize,
            modelName: 'Subscription',
            tableName: 'subscriptions',
            timestamps: true,
            underscored: true,
            indexes: [
                { fields: ['company_id','status','plan', 'next_due_date']}
            ]
        }
    )

    return Subscription
}