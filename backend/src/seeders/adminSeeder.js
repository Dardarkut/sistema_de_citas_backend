const bcrypt = require('bcryptjs');
const { sequelize, User } = require('../models');
require('dotenv').config();

const seedAdmin = async () => {
  try {
    await sequelize.authenticate();

    const hashedPassword = await bcrypt.hash('123456', 10);

    const existingAdmin = await User.findOne({
      where: { username: 'AdminUser' }
    });

    if (existingAdmin) {
      await existingAdmin.update({
        fullName: 'System Administrator',
        email: 'admin@example.com',
        password: hashedPassword,
        role: 'admin'
      });

      console.log('Admin user updated successfully.');
      process.exit(0);
    }

    await User.create({
      fullName: 'System Administrator',
      username: 'AdminUser',
      email: 'admin@example.com',
      password: hashedPassword,
      role: 'admin'
    });

    console.log('Default admin user created successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding admin user:', error.message);
    process.exit(1);
  }
};

seedAdmin();