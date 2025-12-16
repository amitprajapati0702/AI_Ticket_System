import express from "express"
import { updateuser,login,signup,logout,getuser } from "../controller/user.js"
import { authenticate } from "../middleware/auth.js"
const router = express.Router()

router.post("/update-user",authenticate,updateuser)
router.get("/users",authenticate,getuser)
router.post("/signup",signup)
router.post("/login",login)
router.post("/logout",logout)

export default router;