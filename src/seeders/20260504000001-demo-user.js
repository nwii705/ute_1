'use strict';

const bcrypt = require('bcryptjs');
const { Op } = require('sequelize');

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    await queryInterface.bulkInsert('Users', [
      {
        email: 'admin@gmail.com',
        password: bcrypt.hashSync('Admin@123', 10),
        firstName: 'Quoc',
        lastName: 'Nguyen',
        address: 'Dak Lak',
        phoneNumber: '0123456789',
        gender: true,
        roleId: '1',
        createdAt: now,
        updatedAt: now
      },
      {
        email: 'gv_hcmute@gmail.com',
        password: bcrypt.hashSync('Teacher@123', 10),
        firstName: 'Giang',
        lastName: 'Vien',
        address: 'HCMUTE',
        phoneNumber: '0987654321',
        gender: false,
        roleId: '2',
        createdAt: now,
        updatedAt: now
      }
    ]);
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('Users', {
      email: {
        [Op.in]: ['admin@gmail.com', 'gv_hcmute@gmail.com']
      }
    });
  }
};
