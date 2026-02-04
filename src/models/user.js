const bcrypt = require('bcrypt');
const saltRounds = Number(process.env.SALT_ROUNDS || 10);
const { Model } = require('sequelize')

module.exports = (sequelize, DataTypes) =>{
    class User extends Model {}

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
                allowNull: true
            },
            password: {
                type: DataTypes.STRING,
                allowNull: false
            },
            address: {
                type: DataTypes.JSON,
                allowNull: true,
                get(){
                    const rawValue = this.getDataValue('address')
                    return rawValue ? { city: rawValue.city, state: rawValue.state, country: rawValue.country, district: rawValue.district } : null
                }   
            },
            phone_number: {
                type: DataTypes.STRING(20)
            },
            role: {
                type: DataTypes.ENUM('user','company','admin'),
                defaultValue: 'user'
            }

        },
        {
            sequelize,
            modelName: 'User',
            tableName: 'users',
            timestamps: true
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



