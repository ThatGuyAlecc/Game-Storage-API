import express from 'express'
import { register, login, changeRole, deleteUserById, deleteStartingAdmin, createAdminUser } from '../controllers/authController.js'
import { authenticateToken } from '../middleware/authValidation.js'

const router = express.Router()

router.post('/register', register)
router.post('/login', login)
router.patch('/changeRole/:id', authenticateToken(['Admin']), changeRole)
router.delete('/deleteUser/:id', authenticateToken(['Admin']), deleteUserById)
router.delete('/deleteStartingAdmin', authenticateToken(['Admin']), deleteStartingAdmin)
router.post('/createAdminUser', authenticateToken(['Admin']), createAdminUser)

export default router