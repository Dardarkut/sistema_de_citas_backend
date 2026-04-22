const sequelize = require('../config/database');
const User = require('./User');
const Appointment = require('./Appointment');

User.hasMany(Appointment, { foreignKey: 'userId', as: 'appointments' });
Appointment.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = {
  sequelize,
  User,
  Appointment,
};
