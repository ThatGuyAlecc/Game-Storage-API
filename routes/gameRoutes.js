import express from 'express'
import { createGame, getAllGames, getGameById, deleteGame } from '../controllers/gameController.js'
import gameValidation from '../middleware/gameValidation.js'
import { authenticateToken } from '../middleware/authValidation.js'
const router = express.Router()

router.get('/', authenticateToken(['Admin', 'Regular']), getAllGames)
router.get('/:id', authenticateToken(['Regular', 'Admin']), getGameById)
router.post('/', authenticateToken(['Admin']), gameValidation, createGame)
router.put('/:id', authenticateToken(['Admin']), gameValidation)
router.delete('/:id', authenticateToken(['Admin']), deleteGame)

export default router