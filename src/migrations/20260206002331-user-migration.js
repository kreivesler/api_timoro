'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

    await queryInterface.createTable('users',{
        id: {
          type: Sequelize.UUID,
          allowNull: false,
          primaryKey: true,
          defaultValue: Sequelize.literal('uuid_generate_v4()')
        },
        name: {
          type: Sequelize.STRING(150),
          allowNull: false
        },
        email: {
          type: Sequelize.STRING(100),
          allowNull: false,
          unique: true,
        },
        cpf: {
          type: Sequelize.STRING(15),
          allowNull: true
        },
        password: {
          type: Sequelize.STRING,
          allowNull: false
        },
        phone_number: {
          type: Sequelize.STRING(20),

        },
        role: {
          type: Sequelize.ENUM('candidate','company','admin'),
          defaultValue: 'candidate'
        },
        country: {
          type: Sequelize.STRING(20),
          allowNull: true
        },
        state: {
          type: Sequelize.STRING(20),
          allowNull: true
        },
        city: {
          type: Sequelize.STRING(20),
          allowNull: true
        },
        district: {
          type: Sequelize.STRING(100),
          allowNull: true
        },
        address: {
          type: Sequelize.JSON,
          allowNull: true
        },
        created_at: {
          type: Sequelize.DATE,
          allowNull: false
        },
        updated_at: {
          type: Sequelize.DATE,
          allowNull: false
        }
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('users')
  }
};
