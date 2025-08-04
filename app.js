require('dotenv').config()

const express = require('express')
const productsRouter = require ('./routes/products')

const app = express() ; 
const connectDB = require('./db/connect')
app.use(express.json())

app.get ('/' , (req ,res)=>{
    res.send('<h1> store API </h1> <a href = "api/v1/products">products route</a> ')
})
app.use('/api/v1/products', productsRouter);


const notFound = require('./middleware/not-found')
const errorHandlerMiddleware = require('./middleware/error-handler')
const port = 3000 || process.env.PORT
const start = async () =>{
    try{
        await connectDB(process.env.MONGO_URI)
        app.listen(port , console.log(`listening to port ${port}`))
    }
    catch (err) {
        console.log(err);
    }
} 
start()
app
app.use(notFound)