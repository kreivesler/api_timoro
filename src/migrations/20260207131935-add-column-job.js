'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.addColumn('jobs', 'state', {
      type: Sequelize.STRING,
      allowNull: false
    })

    await queryInterface.addColumn('jobs','city', {
      type: Sequelize.STRING,
      allowNull: false
    })

    await queryInterface.addColumn('jobs', 'country', {
      type: Sequelize.STRING,
      allowNull: false
    })
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.dropTable('jobs')
  }
};
