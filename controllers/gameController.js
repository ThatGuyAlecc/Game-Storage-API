import { game } from '../config/database.js'

export const getAllGames = async (req, res) => {
    try {
        let filter = {}
        if (req.query.releaseYear) {
            const year = parseInt(req.query.releaseYear)
            if (!Number.isNaN(year)) {
                filter.releaseYear = year
            }
        }
        if (req.query.title) {
            filter.title = { $regex: req.query.title, $options: 'i' }
        }
        if (req.query.developer) {
            filter.developer = { $regex: req.query.developer, $options: 'i'}
        }

        const games = await game.find(filter)
        res.json(games)
    } catch (err) {
        res.status(500).json({ error: 'Database error' })
    }
}

export const getGameById = async (req, res) => {
    try {
        const id = parseInt(req.params.id, 10)
        if(Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" })

        const getGame = await game.findOne({ id: id })
        if(!getGame) return res.status(404).json({ error: "Game not found" })
        res.json(getGame)
    } catch (err) {
        res.status(500).json({ error: "Database error" })
    }
}

export const createGame = async (req, res) => {
    try {
        const { title, developer, publisher, releaseYear } = req.body
        const maxIdDoc = await game.findOne().sort({ id: -1 }).limit(1)
        const newId = maxIdDoc ? maxIdDoc.id + 1 : 1

        const newGame = {
            id: newId,
            title: title,
            developer: developer,
            publisher: publisher,
            releaseYear: releaseYear
        }

        const createdGame = await game.create(newGame)
        res.status(201).json(createdGame)
    } catch (err) {
        res.status(500).json({ error: 'Database error' })
    }
}

export const updateGame = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        if(Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" })

        const { title, developer, publisher, releaseYear } = req.body

        const result = await game.updateOne(
            { id: id },
            { $set: {title: title, developer: developer, publisher: publisher, releaseYear: releaseYear}}
        )

        if(result.matchedCount === 0) {
            return res.status(404).json({ error: 'Game not found' })
        }

        const updatedGame = await game.findOne({ id: id })
        res.json(updatedGame)
    } catch (err) {
        res.status(500).json({ error: "Database error" })
    }
}

export const deleteGame = async (req, res) => {
    try {
        const id = parseInt(req.params.id)
        if(Number.isNaN(id)) return res.status(400).json({ error: "Invalid id" })
    
        const result = await game.deleteOne({ id: id })

        if(result.deletedCount === 0) {
            return res.status(404).json({ error: 'Game not found' })
        }

        res.status(204).send()
    } catch (err) {
        res.status(500).json({ error: "Database error" })
    }
}