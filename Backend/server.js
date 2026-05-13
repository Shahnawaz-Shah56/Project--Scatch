require('dotenv').config();
const connectDB = require('./src/config/mongoose_connection')

const app = require('./src/app')

connectDB().then(() => {
    app.listen(3000, () => {
        console.log('Server running on port 3000 ✅')
    })
}).catch((err) => {
    console.log('DB connection failed ❌', err)
})