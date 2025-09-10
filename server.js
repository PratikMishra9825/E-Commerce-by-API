import express from 'express'
import mongoose from 'mongoose'
import userRouter from './Routes/user.js'
import productRouter from './Routes/product.js'
import cartRouter from './Routes/cart.js'
import bodyParser from 'express'
 
 import  { config } from 'dotenv';
const app = express();

app.use(bodyParser.json());

//.env setup
config({path: ".env"});

//user router
 app.use('/api/user', userRouter);

 //product router
app.use('/api/product', productRouter);

//cart router
app.use('/api/cart', cartRouter);

//home route
app.get('/',(req, res) =>{
    res.json({message: "This is home route working"})
})

mongoose.connect(process.env.MONGODB_URI ,
    {
        dbName: "E_Commerce_API",
    }
).then(() =>console.log("Mongodb connected ....!")).catch((err) =>console.log(err))

const port = process.env.PORT;
app.listen(port, ()=>console.log(`Server is running in port`))
