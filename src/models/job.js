const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes)=>{
    class Job extends Model {
        static associate(models){
            Job.belongsTo(models.Company, {
                foreignKey: 'company_id'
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
                type: DataTypes.TEXT(800),
                allowNull: false
            },
            experience: {
                type: DataTypes.ENUM('none', 'Junior', 'Pleno', 'Senior'),
                allowNull: false
            },
            remote: {
                type: DataTypes.BOOLEAN,
                defaultValue: false
            },

        },
        {
            sequelize,
            modelName: 'Job',
            tableName: 'jobs',
            timestamps: true
        }
    )
    return Job;
}