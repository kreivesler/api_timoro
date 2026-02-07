'use strict';
const bcrypt = require('bcrypt')
const saltRounds = Number(process.env.SALT_ROUNDS || 10);
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    const hashPass = await bcrypt.hash('john001', saltRounds)
    
    await queryInterface.bulkInsert('users',[{
      id: Sequelize.literal('uuid_generate_v4()'),
      name: 'John Doe',
      email: 'johndoe01@gmail.com',
      password: hashPass,
      role: 'company',
      created_at: new Date(),
      updated_at: new Date()
    }], { individualHooks: true })
  },

  async down (queryInterface, Sequelize) {

    await queryInterface.bulkDelete('users', null, {})
  }
};
