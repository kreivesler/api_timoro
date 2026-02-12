const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes)=>{
    class CvSkill extends Model {
        static associate(models){
            CvSkill.belongsTo(models.Cv, {
                foreignKey: 'cv_id'
            })

            CvSkill.belongsTo(models.Skill, {
                foreignKey: 'skill_id'
            })
        }
    }

    CvSkill.init(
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
            skill_id: {
                type: DataTypes.UUID,
                allowNull: false
            },
            level: {
                type: DataTypes.ENUM('basic', 'intermediate', 'advanced'),
                allowNull: false
            }
        },
        {
            sequelize,
            modelName: 'CvSkill',
            tableName: 'cv_skills',
            timestamps: false,
            indexes: [
                { fields: ['skill_id']},
                { fields: ['cv_id']}
            ]
        }
    )

    return CvSkill
}