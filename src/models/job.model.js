const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes)=>{
    class Job extends Model {
        static associate(models){
            Job.belongsTo(models.Company, {
                foreignKey: 'company_id'
            })

            Job.hasMany(models.Application, {
                foreignKey: 'job_id'
            })
        }
    }
    Job.init(
        {
            id: {
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true
            },
            company_id: {
                type: DataTypes.UUID,
                allowNull: false
            },
            title: {
                type: DataTypes.STRING(100),
                allowNull: false,
                set(value){
                    const title = value.toUpperCase().trim()
                    this.setDataValue('title', title)
                }
            },
            description: {
                type: DataTypes.TEXT,
                allowNull: false
            },
            experience: {
                type: DataTypes.ENUM('sem-experiencia', 'junior', 'pleno', 'senior'),
                allowNull: false
            },
            remote: {
                type: DataTypes.BOOLEAN,
                defaultValue: false
            },
            nivel: {
                type: DataTypes.ENUM('operational', 'assistant', 'strategic'),
                allowNull: false
            },
            status: {
                type: DataTypes.ENUM('open', 'closed', 'paused'),
                defaultValue: 'open'
            },
            expires_at: {
                type: DataTypes.DATE,
                allowNull: true
            },
            published_at: {
                type: DataTypes.DATE,
                defaultValue: DataTypes.NOW
            },
            applications_count: {
                type: DataTypes.INTEGER,
                defaultValue: 0,
                validate: {
                    isInt: true
                }
            },
            state: {
                type: DataTypes.STRING,
                allowNull: false
            },
            city: {
                type: DataTypes.STRING,
                allowNull: false
            },
            country: {
                type: DataTypes.STRING,
                allowNull: false
            },
            is_apprentice: {
                type: DataTypes.BOOLEAN,
                defaultValue: false,
                allowNull: false
            }

        },
        {
            sequelize,
            modelName: 'Job',
            tableName: 'jobs',
            timestamps: true,
            underscored: true,
            scopes: {
                for_minors: {
                    where: {
                        is_apprentice: true
                    }
                },
                for_adults: {
                    where: {
                        is_apprentice: false
                    }
                }
            },
            indexes: [
                { fields: ['company_id']},
                { fields: ['remote']},
                { fields: ['nivel','experience']},
                { fields: ['country', 'state', 'city']}
            ]
        }
    )
    return Job;
}