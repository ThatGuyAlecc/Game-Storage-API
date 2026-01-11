import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import { user } from '../config/database.js'

dotenv.config()

const JWT_SECRET = process.env.JWT_SECRET_KEY

export const login = async (req, res) => {
    const { username, password } = req.body

    if (!username || !password) {
        return res.status(400).json({ error: 'Username and password required' })
    }

    const userCheck = await user.findOne({username: username})
    if (!userCheck) {
        return res.status(401).json({ error: 'No user with that username. Please sign-up.'})
    }

    const passwordOk = await bcrypt.compare(password, userCheck.password)
    if (!passwordOk) {
        return res.status(401).json({ error: 'Password is incorrect' })
    }

    const payload = { id: userCheck.id, username: userCheck.username, role: userCheck.role }
    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' })

    res.json({token})
}


export const register = async (req, res) => {
    try {
        const { username, password } = req.body

        const userCheck = await user.findOne({username: username})
        if (userCheck) {
            return res.status(409).json({ error: 'Username is already taken' })
        }
        const passwordHash = await bcrypt.hash(password, 10)


        const maxIdDoc = await user.findOne().sort({ id: -1 }).limit(1)
        const newId = maxIdDoc ? maxIdDoc.id + 1 : 1
        const newUser = {
            id: newId,
            username: username,
            password: passwordHash
        }

        const createdUser = await user.create(newUser)
    
        return res.status(201).json({ id: createdUser.id, username: createdUser.username })
    } catch (err) {
        return res.status(400).json({ error: 'Payload error' })
    }

}

export const changeRole = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        if (Number.isNaN(id)) {
            return res.status(400).json({ error: 'Invalid id' })
        }
        const { role } = req.body

        if (!req.body.role) {
            return res.status(400).json({ error: 'Role is required' })
        }

        if (!['Admin', 'Regular'].includes(role)) {
            return res.status(400).json({ error: 'Invalid role, must be either Admin or Regular'})
        }

        const updatedUser = await user.findOneAndUpdate(
            { id: id },
            { role: role },
            { new: true }
        )

        if (!updatedUser) {
            return res.status(404).json({ error: 'User not found' })
        }

        return res.status(200).json({ id: updatedUser.id, username: updatedUser.username, role: updatedUser.role })
    } catch (err) {
        return res.status(500).json({ error: 'Payload error' })
    }
}

export const deleteStartingAdmin = async (req, res) => {
    try {
        const result = await user.deleteOne({ id: 1 })

        if (result.deletedCount === 0) {
            return res.status(404).json({ error: 'User not found' })
        }
        return res.status(204).json({ Success: 'Starting admin removed' })
    } catch (err) {
        res.status(400).json({ error: 'Database error'})
    }
}

export const deleteUserById = async (req, res) => {
    const id = parseInt(req.params.id)
    if (Number.isNaN(id)) {
        return res.status(400).json({ error: 'Invalid id' })
    }
    const result = await user.deleteOne({ id: id })

    if (result.deletedCount === 0) {
        return res.status(404).json({ error: 'User not found' })
    }
    res.status(204).send()
}

export const createAdminUser = async (req, res) => {
    const { username, password } = req.body

    const userCheck = await user.findOne({username: username})
    if (userCheck) {
        return res.status(409).json({ error: 'Username is already taken' })
    }
    const passwordHash = await bcrypt.hash(password, 10)


    const maxIdDoc = await user.findOne().sort({ id: -1 }).limit(1)
    const newId = maxIdDoc ? maxIdDoc.id + 1 : 1
    const newUser = {
        id: newId,
        username: username,
        password: passwordHash,
        role: 'Admin'
    }

    const createdUser = await user.create(newUser)
    
    return res.status(201).json({ id: createdUser.id, username: createdUser.username, role: 'Admin'})
}