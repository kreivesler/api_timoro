const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes)=>{
    class Skill extends Model {
        static associate(models){
            Skill.hasMany(models.CvSkill, {
                foreignKey: 'skill_id'
            })
        }
    }

    Skill.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
                allowNull: false
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false
            },
            type: {
                type: DataTypes.ENUM('hard','soft'),
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: 'Skill',
            tableName: 'skills',
            timestamps: false,
            indexes: [
                { fields: ['name']}
            ]
        }
    )

    return Skill
}