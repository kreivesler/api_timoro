const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes)=>{
    class Application extends Model {
        static associate(models){
            Application.belongsTo(models.User, {
                foreignKey: 'user_id'
            })
            
            Application.belongsTo(models.Job, {
                foreignKey: 'job_id'
            })
        }
    }

    Application.init(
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
            job_id: {
                type: DataTypes.UUID,
                allowNull: false
            },
            ai_score: {
                type: DataTypes.INTEGER,
                allowNull: true
            },
            ai_reason: {
                type: DataTypes.TEXT,
                allowNull: true
            }

        },
        {
            sequelize,
            modelName: 'Application',
            tableName: 'applications',
            timestamps: false
        }
    )

    return Application;
}