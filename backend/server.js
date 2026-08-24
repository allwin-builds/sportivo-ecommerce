const express=require("express"),cors=require("cors"),dotenv=require("dotenv");
const connectDB=require("./config/db");const productRoutes=require("./routes/productRoutes"),orderRoutes=require("./routes/orderRoutes"),contactRoutes=require("./routes/contactRoutes");
dotenv.config();const app=express();app.use(cors());app.use(express.json());app.get("/api/health",(req,res)=>res.json({status:"ok",service:"SPORTIVO API"}));app.use("/api/products",productRoutes);app.use("/api/orders",orderRoutes);app.use("/api/contact",contactRoutes);
const PORT=process.env.PORT||5000;
if(process.env.MONGO_URI){connectDB().catch(err=>console.error("MongoDB:",err.message));}else console.log("MONGO_URI not configured — API will use in-memory demo mode where applicable.");
app.listen(PORT,()=>console.log(`SPORTIVO API running on http://localhost:${PORT}`));