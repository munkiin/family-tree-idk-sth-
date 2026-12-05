import express from 'express';
import mongoose from 'mongoose'; 
import cors from 'cors';
import userRouter from '../urginmod-be/route/user.route.js';
import treeRouter from "./route/tree.route.js";
import personRouter from "./route/person.route.js";

const connectDb = async() => { 
   await mongoose.connect('mongodb+srv://buyndelgerotgonjargal45_db_user:BhillhpZxExTbWZ5@cluster0.edu2nlw.mongodb.net/')
}
connectDb();
const app = express();

app.use(express.json());
app.use(cors());


const port = 8080;


app.use('/', userRouter);
app.use("/tree", treeRouter);
app.use("/person", personRouter);
connectDb();


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});