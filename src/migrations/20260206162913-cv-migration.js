'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('cvs',{
      id: {
        type: Sequelize.UUID,
        allowNull: false,
        primaryKey: true,
        defaultValue: Sequelize.literal('uuid_generate_v4()')
      },
      user_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      city: {
        type: Sequelize.STRING(20),
        allowNull: false
      },
      state: {
        type: Sequelize.STRING(20),
        allowNull: false
      },
      district: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      summary: {
        type: Sequelize.STRING(300),
        allowNull: false
      },
      education_level: {
        type: Sequelize.ENUM(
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
        type: Sequelize.ENUM('remote', 'hybrid', 'onsite'),
        defaultValue: 'onsite'
      },
      available_for_hire: {
        type: Sequelize.BOOLEAN,
        allowNull: false
      }
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('cvs')
  }
};
