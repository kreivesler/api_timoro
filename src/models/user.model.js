const bcrypt = require('bcrypt');
const saltRounds = Number(process.env.SALT_ROUNDS || 10);
const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes) =>{
    class User extends Model {
        static associate(models){
            User.hasOne(models.Company, {
                foreignKey: 'user_id'
            })

            User.hasMany(models.Application, {
                foreignKey: 'user_id'
            })

            User.hasMany(models.Cv, {
                foreignKey: 'user_id'
            })
        }
    }

    User.init(
        {
            id:{
                type: DataTypes.UUID,
                defaultValue: DataTypes.UUIDV4,
                primaryKey: true,
            },
            name: {
                type: DataTypes.STRING(150),
                allowNull: false,
                get(){
                    const rawValue = this.getDataValue('name')
                    return rawValue ? rawValue.toUpperCase() : null
                }
            },
            email: {
                type: DataTypes.STRING(100),
                allowNull: false,
                unique: true,
                validate: {
                    isEmail: true
                },
                get(){
                    const rawValue = this.getDataValue('email')
                    return rawValue ? rawValue.toUpperCase() : null
                }
            },
            cpf: {
                type: DataTypes.STRING(15),
                allowNull: true,
                get(){
                    const cpf = this.getDataValue('cpf')
                    return cpf ? cpf.slice(0,6) + '*******' : null
                }
            },
            password: {
                type: DataTypes.STRING,
                allowNull: false
            },
            phone_number: {
                type: DataTypes.STRING(20)
            },
            role: {
                type: DataTypes.ENUM('user','company','admin'),
                defaultValue: 'user'
            },
            country: {
                type: DataTypes.STRING(20),
                allowNull: true
            },
            state: {
                type: DataTypes.STRING(20),
                allowNull: true
            },
            city: {
                type: DataTypes.STRING(20),
                allowNull: true
            },
            district: {
                type: DataTypes.STRING(100),
                allowNull: true
            },
            address: {
                type: DataTypes.JSON,
                allowNull: true,
            },
            created_at: {
                type: DataTypes.DATE,
                allowNull: false
            },
            updated_at: {
                type: DataTypes.DATE,
                allowNull: false
            }

        },
        {
            sequelize,
            modelName: 'User',
            tableName: 'users',
            timestamps: true,
            underscored: true
        }
    )

    User.beforeCreate(async (user)=> {
        user.password = await bcrypt.hash(user.password, saltRounds)
    })
    User.beforeUpdate(async (user) => {
        if(user.changed('password')){
            user.password = await bcrypt.hash(user.password, saltRounds)
        }
    })

    return User;
}



