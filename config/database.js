import mongoose from 'mongoose'
import dotenv from 'dotenv'

dotenv.config()
const uri = process.env.MONGODB_URI
const dbName = process.env.MONGODB_NAME

const startingGames = [ { id: 1, title: "The Legend of Zelda: Breath of the Wild", developer: "Nintendo", publisher: "Nintendo", releaseYear: 2017},
    { id: 2, title: "Resident Evil 4", developer: "Capcom", publisher: "Capcom", releaseYear: 2005},
    { id: 3, title: "Minecraft", developer: "Mojang", publisher: "Mojang", releaseYear: 2011}
]

// Creates a starting admin user with default password: Pa$$w0rd
// Please login as starting admin and create your own personal admin user using the '/createAdminUser' route,
// then remove the starting admin user using the '/removeStartingAdmin' route
const startingUser = { id: 1, username: "admin0", password: "$2b$10$BJUgsRwkVn2OlO7XMwezke75XOMT2BmjStHAwXkU3aRr7YoeuzrGy", role: "Admin"}

const Schema = mongoose.Schema
const gameSchema = new Schema({
    id: Number,
    title: String,
    developer: String,
    publisher: String,
    releaseYear: Number
})

const userSchema = new Schema({
    id: Number,
    username: String,
    password: String,
    role: { type: String, enum: ['Admin', 'Regular'], default: 'Regular' }
})

const game = mongoose.model('Game', gameSchema)

const user = mongoose.model('User', userSchema)

const gamedbInit = async () => {
    try {
        await mongoose.connect(uri, { dbName: dbName })
        console.log("Connected to MongoDB")
        const count = await game.countDocuments()
        const userCount = await user.countDocuments()
        if (count === 0) {
            await game.insertMany(startingGames)
            console.log("Some games added to db")
        } else {
            console.log("Existing data found in game db, so nothing was added")
        }
        if (userCount === 0) {
            await user.insertOne(startingUser)
            console.log('No users found in db so admin0 user was added')
        } else {
            console.log("Existing user(s) detected, so no user was added.")
        }
    } catch (err) {
        console.log("Connection or init failed", err)
        throw err
    }
}

export { gamedbInit, game, user }