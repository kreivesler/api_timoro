'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.bulkInsert('plans', [
      {
        id: '11111111-1111-4111-a111-123456789000',
        name: 'Starter (Free)',
        max_jobs: 1,
        max_candidates_per_jobs: 15,
        price: 0.00,
        has_ai_screening: false,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: '22222222-2222-4222-a222-123456789000',
        name: 'Essencial',
        max_jobs: 5,
        max_candidates_per_jobs: 100,
        price: 497.00,
        has_ai_screening: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: '33333333-3333-4333-a333-123456789000',
        name: 'Avançado',
        max_jobs: 15,
        max_candidates_per_jobs: 500,
        price: 897.00,
        has_ai_screening: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: '44444444-4444-4444-a444-123456789000',
        name: 'Elite Corporativo',
        max_jobs: 999,
        max_candidates_per_jobs: 9999,
        price: 1997.00,
        has_ai_screening: true,
        created_at: new Date(),
        updated_at: new Date()
      },
      {
        id: '55555555-5555-4555-a555-123456789000',
        name: 'Timoro Premium Candidato',
        max_jobs: 0,
        max_candidates_per_jobs: 0,
        price: 49.90,
        has_ai_screening: true,
        created_at: new Date(),
        updated_at: new Date()
      }
    ], {});
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.bulkDelete('plans', null, {});
  }
};
