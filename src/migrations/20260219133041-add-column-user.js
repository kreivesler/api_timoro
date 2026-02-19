'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('users', 'company_id', {
      type: Sequelize.UUID,
      allowNull: true,
      references: {
        model: 'companies',
        key: 'id'
      }
    })

    await queryInterface.removeColumn('users', 'role')

    await queryInterface.addColumn('users', 'user_type', {
      type: Sequelize.STRING,
      allowNull: false
    })

    await queryInterface.addColumn('users', 'company_role', {
      type: Sequelize.STRING,
      allowNull: true
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('users')
  }
};
