import express from "express"
import cookieParser from "cookie-parser";
import cors from "cors"
import dotenv from "dotenv"
import connectDB from "./utils/db.js";
import userRoute from "./routes/user.route.js"
dotenv.config();

const app = express();

//middlewares
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
const corsOption = {
    origin:'http://localhost:5173',
    credentials : true
}
app.use(cors(corsOption))
const PORT = process.env.PORT;

//apis
// "http://localhost:8000/api/v1/user"
app.use("/api/v1/user",userRoute);

connectDB();










app.listen(PORT , ()=>{
    console.log(`Server running at port ${PORT}`);
})