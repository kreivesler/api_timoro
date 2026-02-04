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
                primaryKey: true
            },
            name: {
                type: DataTypes.STRING(100),
                allowNull: false
            },
            type: {
                type: DataTypes.ENUM('hard','soft')
            }
        },
        {
            sequelize,
            modelName: 'Skill',
            tableName: 'skills',
            indexes: [
                { fields: ['name']}
            ]
        }
    )

    return Skill
}