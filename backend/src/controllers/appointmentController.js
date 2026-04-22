const { Appointment, User } = require('../models');

const validateAppointmentFields = ({ appointmentDate, appointmentTime, description }) => {
  return appointmentDate && appointmentTime && description;
};

const createAppointment = async (req, res) => {
  try {
    const { appointmentDate, appointmentTime, description } = req.body;
    const userId = req.user.id;

    if (!validateAppointmentFields({ appointmentDate, appointmentTime, description })) {
      return res.status(400).json({ message: 'appointmentDate, appointmentTime and description are required.' });
    }

    const appointment = await Appointment.create({
      userId,
      appointmentDate,
      appointmentTime,
      description,
      status: 'SCHEDULED',
    });

    return res.status(201).json({ message: 'Appointment created successfully.', appointment });
  } catch (error) {
    return res.status(500).json({ message: 'Error creating appointment.', error: error.message });
  }
};

const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.findAll({
      where: { userId: req.user.id },
      order: [
        ['appointmentDate', 'ASC'],
        ['appointmentTime', 'ASC'],
      ],
    });

    return res.status(200).json(appointments);
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching appointments.', error: error.message });
  }
};

const updateMyAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const { appointmentDate, appointmentTime, description, status } = req.body;

    const appointment = await Appointment.findOne({ where: { id, userId: req.user.id } });

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found.' });
    }

    await appointment.update({
      appointmentDate: appointmentDate || appointment.appointmentDate,
      appointmentTime: appointmentTime || appointment.appointmentTime,
      description: description || appointment.description,
      status: status || appointment.status,
    });

    return res.status(200).json({ message: 'Appointment updated successfully.', appointment });
  } catch (error) {
    return res.status(500).json({ message: 'Error updating appointment.', error: error.message });
  }
};

const cancelMyAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findOne({ where: { id, userId: req.user.id } });

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found.' });
    }

    await appointment.update({ status: 'CANCELLED' });

    return res.status(200).json({ message: 'Appointment cancelled successfully.', appointment });
  } catch (error) {
    return res.status(500).json({ message: 'Error cancelling appointment.', error: error.message });
  }
};

const deleteMyAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findOne({ where: { id, userId: req.user.id } });

    if (!appointment) {
      return res.status(404).json({ message: 'Appointment not found.' });
    }

    await appointment.destroy();

    return res.status(200).json({ message: 'Appointment deleted successfully.' });
  } catch (error) {
    return res.status(500).json({ message: 'Error deleting appointment.', error: error.message });
  }
};

const getAllAppointments = async (_req, res) => {
  try {
    const appointments = await Appointment.findAll({
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['id', 'fullName', 'username', 'email'],
        },
      ],
      order: [
        ['appointmentDate', 'ASC'],
        ['appointmentTime', 'ASC'],
      ],
    });

    return res.status(200).json(appointments);
  } catch (error) {
    return res.status(500).json({ message: 'Error fetching all appointments.', error: error.message });
  }
};

const createAppointmentForAnyUser = async (req, res) => {
  try {
    const { userId, appointmentDate, appointmentTime, description } = req.body;

    if (!userId || !validateAppointmentFields({ appointmentDate, appointmentTime, description })) {
      return res.status(400).json({ message: 'userId, appointmentDate, appointmentTime and description are required.' });
    }

    const user = await User.findByPk(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const appointment = await Appointment.create({
      userId,
      appointmentDate,
      appointmentTime,
      description,
      status: 'SCHEDULED',
    });

    return res.status(201).json({ message: 'Cita creada exitosamente.', appointment });
  } catch (error) {
    return res.status(500).json({ message: 'Error al crear la cita para el usuario.', error: error.message });
  }
};

const updateAnyAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const { userId, appointmentDate, appointmentTime, description, status } = req.body;

    const appointment = await Appointment.findByPk(id);

    if (!appointment) {
      return res.status(404).json({ message: 'Cita no encontrada.' });
    }

    if (userId) {
      const user = await User.findByPk(userId);
      if (!user) {
        return res.status(404).json({ message: 'Usuario objetivo no encontrado.' });
      }
    }

    await appointment.update({
      userId: userId || appointment.userId,
      appointmentDate: appointmentDate || appointment.appointmentDate,
      appointmentTime: appointmentTime || appointment.appointmentTime,
      description: description || appointment.description,
      status: status || appointment.status,
    });

    return res.status(200).json({ message: 'Cita actualizada exitosamente.', appointment });
  } catch (error) {
    return res.status(500).json({ message: 'Error al actualizar la cita.', error: error.message });
  }
};

const deleteAnyAppointment = async (req, res) => {
  try {
    const { id } = req.params;
    const appointment = await Appointment.findByPk(id);

    if (!appointment) {
      return res.status(404).json({ message: 'Cita no encontrada.' });
    }

    await appointment.destroy();

    return res.status(200).json({ message: 'Cita eliminada exitosamente.' });
  } catch (error) {
    return res.status(500).json({ message: 'Error al eliminar la cita.', error: error.message });
  }
};

module.exports = {
  createAppointment,
  getMyAppointments,
  updateMyAppointment,
  cancelMyAppointment,
  deleteMyAppointment,
  getAllAppointments,
  createAppointmentForAnyUser,
  updateAnyAppointment,
  deleteAnyAppointment,
};
