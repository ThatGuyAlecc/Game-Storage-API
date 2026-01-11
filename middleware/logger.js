import morgan from 'morgan'
import fs from 'fs'
import path from 'path'

const logsDir = path.join(process.cwd(), 'logs')
if(!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir)
}

const accessLogStream = fs.createWriteStream(
    path.join(logsDir, 'access.log'),
    {flags: 'a'}
)

export const consoleLogger = morgan('dev')
export const fileLogger = morgan('combined', { stream: accessLogStream })