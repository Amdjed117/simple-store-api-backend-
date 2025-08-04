const jsonProducts = require('./products.json')
const Product = require ('./models/product')
const connectDB = require ('./db/connect')
require('dotenv').config()

const start = async () =>{
    try{
        await connectDB(process.env.MONGO_URI)
        await Product.deleteMany({})
        await Product.create(jsonProducts)
        console.log('succesfully done !');
    }
    catch(err){
        console.log(err);
    }
}

start()