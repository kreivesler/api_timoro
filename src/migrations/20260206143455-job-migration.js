'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.createTable('jobs', {
      id: {
        type: Sequelize.UUID,
        allowNull: false,
        primaryKey: true,
        defaultValue: Sequelize.literal('uuid_generate_v4()')
      },
      company_id: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'companies',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      title: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      experience: {
        type: Sequelize.ENUM('sem-experiencia', 'junior', 'pleno', 'senior'),
        allowNull: false
      },
      remote: {
        type: Sequelize.BOOLEAN,
        allowNull: false
      },
      nivel: {
        type: Sequelize.ENUM('operational', 'assistant', 'strategic'),
        allowNull: false
      },
      status: {
        type: Sequelize.ENUM('open', 'closed', 'paused'),
        defaultValue: 'open'
      },
      expires_at: {
        type: Sequelize.DATE,
        allowNull: true
      },
      published_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.NOW
      },
      applications_count: {
        type: Sequelize.INTEGER,
        defaultValue: 0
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
    await queryInterface.dropTable('jobs')
  }
};
