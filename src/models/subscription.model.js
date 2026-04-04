const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes)=>{
    class Subscription extends Model {
        static associate(models){
            Subscription.belongsTo(models.Company, {
                foreignKey: 'company_id'
            })
            Subscription.belongsTo(models.User, {
                foreignKey: 'user_id'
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
                allowNull: true
            },
            user_id: {
                type: DataTypes.UUID,
                allowNull: true
            },
            asaas_subscription_id: {
                type: DataTypes.STRING,
                allowNull: true
            },
            plan_id: {
                type: DataTypes.UUID,
                allowNull: false
            },
            value: {
                type: DataTypes.DECIMAL(10,2),
                allowNull: false
            },
            cycle: {
                type: DataTypes.STRING,
                allowNull: true
            },
            status: {
                type: DataTypes.STRING,
                allowNull: false
            },
            next_due_date: {
                type: DataTypes.DATEONLY,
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
                { fields: ['company_id','status','plan_id', 'next_due_date', 'asaas_subscription_id','cycle']}
            ]
        }
    )

    return Subscription
}