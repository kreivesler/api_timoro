const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes)=>{
    class Plan extends Model {
        static associate(models){
            Plan.hasMany(models.Company, {
                foreignKey: 'plan_id'
            })

            Plan.hasMany(models.Subscription, {
                foreignKey: 'plan_id'
            })
        }
    }

    Plan.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true
            },
            name: {
                type: DataTypes.STRING(50),
                allowNull: false
            },
            max_jobs: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            max_candidates_per_jobs: {
                type: DataTypes.INTEGER,
                allowNull: false
            },
            price: {
                type: DataTypes.DECIMAL(10,2),
                allowNull: false
            },
            has_ai_screening: {
                type: DataTypes.BOOLEAN,
                defaultValue: false,
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: 'Plan',
            tableName: 'plans',
            timestamps: true,
            underscored: true
        }
    )

    return Plan;
}