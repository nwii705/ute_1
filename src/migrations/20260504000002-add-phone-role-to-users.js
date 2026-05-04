'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Users', 'phoneNumber', {
      type: Sequelize.STRING,
      allowNull: true
    });

    await queryInterface.addColumn('Users', 'roleId', {
      type: Sequelize.STRING,
      allowNull: true,
      defaultValue: '0'
    });
  },

  async down(queryInterface) {
    await queryInterface.removeColumn('Users', 'roleId');
    await queryInterface.removeColumn('Users', 'phoneNumber');
  }
};
