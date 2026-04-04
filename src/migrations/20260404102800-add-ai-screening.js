'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.addColumn('applications', 'ai_score', {
      type: Sequelize.INTEGER,
      allowNull: true
    });
    await queryInterface.addColumn('applications', 'ai_reason', {
      type: Sequelize.TEXT,
      allowNull: true
    });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('applications', 'ai_score');
    await queryInterface.removeColumn('applications', 'ai_reason');
  }
};
