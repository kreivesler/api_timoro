'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('users', 'kyc_status', {
      type: Sequelize.ENUM('pending', 'verified', 'rejected'),
      defaultValue: 'pending',
      allowNull: false
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('users', 'kyc_status');
  }
};
