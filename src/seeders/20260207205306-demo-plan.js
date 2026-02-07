'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    await queryInterface.bulkInsert('plans',[{
        id: Sequelize.literal('uuid_generate_v4()'),
        name: 'free company',
        max_jobs: 5,
        max_candidates_per_jobs: 30,
        price: 0.00,
        created_at: new Date(),
        updated_at: new Date()
    }])
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('plans', null, {})
  }
};
