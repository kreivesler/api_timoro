'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.changeColumn('subscriptions', 'company_id', {
      type: Sequelize.UUID,
      allowNull: true
    });
    
    await queryInterface.addColumn('subscriptions', 'user_id', {
      type: Sequelize.UUID,
      allowNull: true,
      references: {
        model: 'users',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    });
  },

  down: async (queryInterface, Sequelize) => {
    // Note: Reverting the allowNull: true back to false might fail if there are rows with null company_id
    await queryInterface.changeColumn('subscriptions', 'company_id', {
      type: Sequelize.UUID,
      allowNull: false
    });
    
    await queryInterface.removeColumn('subscriptions', 'user_id');
  }
};
