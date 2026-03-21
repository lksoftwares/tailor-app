const express =  require('express')
const config = require('./config')
const db = require('./db')
const path = require('path')
const cors = require('cors')

const app = express()

const PORT = config.PORT;

console.log('env file: ', process.env.NODE_ENV)

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({extended: true}))
app.use('/uploads', express.static(path.join(__dirname, 'uploads')))

const userRoutes = require('./router/userRoutes')
const roleRoutes = require('./router/roleRoutes')
const customerRoutes = require('./router/customerRoutes')
const customerImagesRoutes = require('./router/customerImagesRoutes')
const menuRoutes = require('./router/menuRoutes')
const orderRoutes = require('./router/orderRoutes')
const orderImagesRoutes = require('./router/orderImagesRoutes')
const backupRestoreRoutes = require('./router/backupRestoreRoutes')

app.use('/', userRoutes)
app.use('/', roleRoutes)
app.use('/', customerRoutes)
app.use('/', customerImagesRoutes)
app.use('/', menuRoutes)
app.use('/', orderRoutes)
app.use('/', orderImagesRoutes)
app.use('/', backupRestoreRoutes)

app.listen(PORT, () => {
    console.log(`servr started on port ${PORT}`)
})