const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes)=>{
    class Experience extends Model {
        static associate(models){
            Experience.belongsTo(models.Cv, {
                foreignKey: 'cv_id'
            })
        }
    }

    Experience.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true
            },
            cv_id: {
                type: DataTypes.UUID,
                allowNull: false
            },
            company: {
                type: DataTypes.STRING(100),
                allowNull: false
            },
            role: {
                type: DataTypes.STRING(100),
                allowNull: false
            },
            start_date: {
                type: DataTypes.DATEONLY,
                allowNull: false
            },
            end_date: {
                type: DataTypes.DATEONLY,
                allowNull: true
            },
            description: {
                type: DataTypes.STRING(300),
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: 'Experience',
            tableName: 'experiences',
            timestamps: false,
            indexes: [
                { fields: ['cv_id']},
                { fields: ['role']},
                { fields: ['cv_id', 'role']}
            ]
        }
    )

    return Experience
}