const express = require('express');
const {
  createAppointment,
  getMyAppointments,
  updateMyAppointment,
  cancelMyAppointment,
  deleteMyAppointment,
  getAllAppointments,
  createAppointmentForAnyUser,
  updateAnyAppointment,
  deleteAnyAppointment,
} = require('../controllers/appointmentController');
const { authenticateToken } = require('../middleware/authMiddleware');
const { authorizeRole } = require('../middleware/roleMiddleware');

const router = express.Router();

router.use(authenticateToken);

router.get('/my', getMyAppointments);
router.post('/my', createAppointment);
router.put('/my/:id', updateMyAppointment);
router.patch('/my/:id/cancel', cancelMyAppointment);
router.delete('/my/:id', deleteMyAppointment);

router.get('/', authorizeRole('admin'), getAllAppointments);
router.post('/', authorizeRole('admin'), createAppointmentForAnyUser);
router.put('/:id', authorizeRole('admin'), updateAnyAppointment);
router.delete('/:id', authorizeRole('admin'), deleteAnyAppointment);

module.exports = router;
