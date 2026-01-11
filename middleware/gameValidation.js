import joi from 'joi'

const gameSchema = joi.object({
    title: joi.string().min(1).required(),
    developer: joi.string().min(1).required(),
    publisher: joi.string().min(1).required(),
    releaseYear: joi.number().integer().required().min(1971).max(new Date().getFullYear() + 5)
})

export const validateGame = (req, res, next) => {
    const { error } = gameSchema.validate(req.body)
    if (error) {
        return res.status(400).json({ error: error.details[0].message })
    }
    next()
}

export default validateGame