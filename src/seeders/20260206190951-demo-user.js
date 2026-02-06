'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {

    await queryInterface.bulkInsert('users',[{
      id: Sequelize.literal('uuid_generate_v4()'),
      name: 'John Doe',
      email: 'johndoe01@gmail.com',
      password: 'john001',
      role: 'company',
      created_at: new Date(),
      updated_at: new Date()
    }])
  },

  async down (queryInterface, Sequelize) {

    await queryInterface.bulkDelete('users', null, {})
  }
};
