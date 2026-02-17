const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes)=>{
    class Notification extends Model {
        static associate(models){
            Notification.belongsTo(models.User, {
                foreignKey: 'user_id'
            })

            Notification.belongsTo(models.Company, {
                foreignKey: 'company_id'
            })
        }
    }

    Notification.init(
        {
            id: {
                type: DataTypes.UUID,
                primaryKey: true,
                defaultValue: DataTypes.UUIDV4
            },
            user_id: {
                type: DataTypes.UUID,
                allowNull: true
            },
            type: {
                type: DataTypes.STRING,
                allowNull: false
            },
            title: {
                type: DataTypes.STRING,
                allowNull: false
            },
            message: {
                type: DataTypes.STRING(400),
                allowNull: false
            },
            read: {
                type: DataTypes.BOOLEAN,
                allowNull: true
            },
            entity_id: {
                type: DataTypes.UUID,
                allowNull: false
            }

        },
        {
            sequelize,
            modelName: 'Notification',
            tableName: 'notifications',
            timestamps: true,
            underscored: true,
            indexes: [
                { fields: ['user_id']},
                { fields: ['type', 'read', 'user_id']}
            ]
        }
    )

    return Notification
}