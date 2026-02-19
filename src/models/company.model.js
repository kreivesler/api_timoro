const { Model} = require('sequelize')

module.exports = (sequelize, DataTypes)=>{
    class Company extends Model {
        static associate(models){
            Company.belongsTo(models.User, {
                foreignKey: 'user_id'
            })

            Company.belongsTo(models.Plan, {
                foreignKey: 'plan_id'
            })

            Company.hasMany(models.Job, {
                foreignKey: 'company_id'
            })

            Company.hasMany(models.Notification, {
                foreignKey: 'company_id'
            })

            Company.hasOne(models.BillingCustomer, {
                foreignKey: 'company_id'
            })

            Company.hasOne(models.Subscription, {
                foreignKey: 'company_id'
            })

            Company.hasMany(models.Payment, {
                foreignKey: 'company_id'
            })

            Company.hasMany(models.User, {
                foreignKey: 'company_id'
            })
        }
    }

    Company.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true
            },
            user_id: {
                type: DataTypes.UUID,
                allowNull: false
            },
            plan_id: {
                type: DataTypes.UUID,
                allowNull: false
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false,
                set(value){
                    const rawValue = value.toUpperCase().trim()
                    this.setDataValue('name', rawValue)
                }
            },
            description: {
                type: DataTypes.TEXT,
                allowNull: true,
                set(value){
                    const rawValue = value.toUpperCase().trim()
                    this.setDataValue('description', rawValue)
                }
            },
            cnpj: {
                type: DataTypes.STRING(15),
                allowNull: false
            },
            phone_number: {
                type: DataTypes.STRING(20),
                allowNull: true
            },
            website: {
                type: DataTypes.STRING(100),
                allowNull: true,
                validate: {
                    isUrl: true
                }
            },
            email: {
                type: DataTypes.STRING(100),
                allowNull: true,
                validate: {
                    isEmail: true
                }
            },


        },
        {
            sequelize,
            modelName: 'Company',
            tableName: 'companies',
            timestamps: true,
            underscored: true
        }
    )


    return Company;
}