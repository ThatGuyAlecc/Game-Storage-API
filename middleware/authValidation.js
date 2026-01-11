import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()
const JWT_SECRET = process.env.JWT_SECRET_KEY

export const authenticateToken = (roles = []) => {
    if (typeof roles === 'string') {
        roles = [roles]
    }

    return (req, res, next) => {
        const authHeader = req.headers['authorization']
        const token = authHeader && authHeader.split(' ')[1]

        if (!token) {
            return res.status(401).json({ error: 'Token missing' })
        }

        jwt.verify(token, JWT_SECRET, (err, userFromToken) => {
            if (err) {
                return res.status(403).json({ error: 'Invalid token' })
            }

            req.user = userFromToken

            if (roles.length && !roles.includes(userFromToken.role)) {
                return res.status(403).json({ error: 'Insufficient permissions' })
            }

            next()
        })
    }
}
