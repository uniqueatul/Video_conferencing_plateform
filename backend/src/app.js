// import express from 'express';
// import{createServer} from "node:http";

// import {Server} from "socket.io";

// import mongoose from 'mongoose';
// import {connectToSocket} from './controllers/socketManager.js';

// import cors from 'cors';
// import userRoutes from "./routes/users.routes.js";


// const app = express();
// const Server = createServer(app);
// const io = connectToSocket(Server);



// app.set("port",( process.env.PORT || 8000))
// app.use(cors());
// app.use(express.json({limit: "40kb"}));
// app.use(express.urlencoded({ limit: "40kb", extended: true }));

// app.use("/api/v1/users", userRoutes);


// const start = async () => {
//     app.set("mongo_user")
//     const connectionDb = await mongoose.connect("mongodb+srv://atulkumarsingh958_db_user:Yw7A0ifvOb8wEYPh@cluster0.leqmv0q.mongodb.net/")

//     console.log(`MONGO Connected DB HOst: ${connectionDb.connection.host}`)
//     server.listen(app.get("port"), () => {
//         console.log("LISTENIN ON PORT 8000")
//     });



// }



// start();


import express from "express";
import { createServer } from "node:http";
import { Server as SocketIOServer } from "socket.io"; // ✅ renamed
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

import { connectToSocket } from "./controllers/socketManager.js";
import userRoutes from "./routes/users.routes.js"; // ✅ use your routes

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// HTTP server
const httpServer = createServer(app);

// Attach socket.io
connectToSocket(httpServer);

// MongoDB connection
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/videoplatform";
mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB error:", err));

// Routes
app.use("/api/users", userRoutes);

app.get("/home", (req, res) => {
  res.json("Hello World!");
});

// Start server
const PORT = process.env.PORT || 8000;
httpServer.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
