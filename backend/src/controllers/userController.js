const { User } = require('../models');

const getUsers = async (_req, res) => {
  try {
    const users = await User.findAll({
      attributes: ['id', 'fullName', 'username', 'email', 'role', 'createdAt'],
      order: [['id', 'ASC']],
    });

    return res.status(200).json(users);
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching users.', error: error.message });
  }
};

module.exports = { getUsers };
