import express from "express";
import mongoose from "mongoose";
import{serve} from "inngest/express"
import {inngest} from "./inngest/client.js"
import{onusersignup} from "./inngest/functions/on-signup.js"
import{OnTicketCreated} from "./inngest/functions/on-ticket.js"
import dotenv from "dotenv";
dotenv.config();

import cors from "cors";
import userRoutes from "./routes/user-route.js";
import ticketroutes from "./routes/ticket.js";

const app = express();
const port = process.env.PORT || 3000;

//MiddleWare
app.use(cors());
app.use(express.json());
app.use("/api/inngest",serve({
     client:inngest,
     functions:[onusersignup,OnTicketCreated]
}))
//Define aRoutes
app.use("/api/auth", userRoutes);
app.use("/api/tickets", ticketroutes);
//Connect The Database
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("Database Connected successfully"))
  .catch((err) => console.log("Database Not connected", err));

//Listen the port
app.listen(port, () => {
  console.log(`The server is running on ${port}`);
});
