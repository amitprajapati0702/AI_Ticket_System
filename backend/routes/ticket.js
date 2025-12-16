import express from "express"
import {authenticate} from "../middleware/auth.js"
import { getticket,gettickets,createTicket } from "../controller/ticket.js";
const router = express.Router()

router.get("/",authenticate,gettickets)
router.get("/:id",authenticate,getticket)
router.post("/",authenticate,createTicket)



export default router;