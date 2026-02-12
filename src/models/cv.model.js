const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes)=>{
    class Cv extends Model {
        static associate(models){
            Cv.belongsTo(models.User, {
                foreignKey: 'user_id'
            })

            Cv.hasMany(models.CvSkill, {
                foreignKey: 'cv_id'
            })

            Cv.hasMany(models.Experience, {
                foreignKey: 'cv_id'
            })
        }
    }

    Cv.init(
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
            city: {
                type: DataTypes.STRING(20),
                allowNull: false
            },
            state: {
                type: DataTypes.STRING(20),
                allowNull: false
            },
            district: {
                type: DataTypes.STRING(100),
                allowNull: false
            },
            summary: {
                type: DataTypes.STRING(300),
                allowNull: false
            },
            education_level: {
                type: DataTypes.ENUM(
                    'fundamental',
                    'medio',
                    'tecnico',
                    'superior_cursando',
                    'superior',
                    'pos',
                    'mestrado',
                    'doutorado'
                ),
                allowNull: false
            },
            work_mode: {
                type: DataTypes.ENUM('remote', 'hybrid', 'onsite'),
                defaultValue: 'onsite'
            },
            available_for_hire: {
                type: DataTypes.BOOLEAN,
                allowNull: false
            }

        },
        {
            sequelize,
            modelName: 'Cv',
            tableName: 'cvs',
            timestamps: false,
            indexes: [
                { fields: ['education_level']},
                { fields: ['state', 'city']},
                { fields: ['state', 'city', 'work_mode']},
                { fields: ['available_for_hire']}
            ]
        }
    )

    return Cv
}