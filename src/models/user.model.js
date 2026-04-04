const bcrypt = require('bcrypt');
const saltRounds = Number(process.env.SALT_ROUNDS || 10);
const pepper = process.env.AUTH_PEPPER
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

            User.hasOne(models.Cv, {
                foreignKey: 'user_id'
            })

            User.hasMany(models.Notification, {
                foreignKey: 'user_id'
            })

            User.belongsTo(models.Company, {
                foreignKey: 'company_id'
            })

            User.hasMany(models.RefreshToken, {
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
            status: {
                type: DataTypes.ENUM('active', 'blocked', 'suspended'),
                defaultValue: 'active',
                allowNull: false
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
            birth_date: {
                type: DataTypes.DATEONLY,
                allowNull: false
            },
            age: {
                type:  DataTypes.VIRTUAL,
                get(){
                    const rawValue = this.getDataValue('birth_date');
                    if (!rawValue) return null;

                    const birthDate = new Date(rawValue);
                    const today = new Date();

                    let age = today.getFullYear() - birthDate.getFullYear();
                    const monthDiff = today.getMonth() - birthDate.getMonth();

                    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                        age--;
                    }

                    return age;
                }
            },
            kyc_status: {
                type: DataTypes.ENUM('pending', 'verified', 'rejected'),
                defaultValue: 'pending',
                allowNull: false
            },
            password: {
                type: DataTypes.STRING,
                allowNull: false
            },
            phone_number: {
                type: DataTypes.STRING(20)
            },
            user_type: {
                type: DataTypes.STRING,
                allowNull: false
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
            company_id:{
                type: DataTypes.UUID,
                allowNull: true
            },
            company_role: {
                type: DataTypes.STRING,
                allowNull: true
            },
            accepted_terms_at: {
                type: DataTypes.DATE,
                allowNull: false
            },
            is_premium: {
                type: DataTypes.BOOLEAN,
                defaultValue: false,
                allowNull: false
            },
            ai_daily_usage: {
                type: DataTypes.INTEGER,
                defaultValue: 0,
                allowNull: false
            },
            last_ai_usage_date: {
                type: DataTypes.DATEONLY,
                allowNull: true
            }
        },
        {
            sequelize,
            modelName: 'User',
            tableName: 'users',
            timestamps: true,
            underscored: true,
            indexes: [
                {fields: ['company_id', 'email', 'country', 'state', 'city']}
            ]
        }
    )

    User.beforeValidate((user) => {
        if (user.birth_date) {
            const birthDate = new Date(user.birth_date);
            const today = new Date();
            let calculatedAge = today.getFullYear() - birthDate.getFullYear();
            const monthDiff = today.getMonth() - birthDate.getMonth();

            if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
                calculatedAge--;
            }

            if (calculatedAge < 14) {
                throw new Error('ECA_DIGITAL_BLOCK: Usuários menores de 14 anos não podem se cadastrar na plataforma.');
            }
        }
    });

    User.beforeCreate(async (user)=> {
        const passwordWithPepper = user.password + pepper
        user.password = await bcrypt.hash(passwordWithPepper, saltRounds)
    })
    User.beforeUpdate(async (user) => {
        if(user.changed('password')){
            const passwordWithPepper = user.password + pepper
            user.password = await bcrypt.hash(passwordWithPepper, saltRounds)
        }
    })

    return User;
}



