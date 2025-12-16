import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.js";
import { inngest } from "../inngest/client.js";

export const signup = async (req, res) => {
  const { email, password, skills = [] } = req.body;
  try {
    if (!email || !password) {
      return res.status(400).json({ error: "Email and password are required" });
    }
    const existing = await User.findOne({ email: String(email).toLowerCase().trim() })
    if (existing) {
      return res.status(409).json({ error: "Email already registered" });
    }
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ email: String(email).toLowerCase().trim(), password: hashed, skills });

    //Fire inngest Event

    try {
      await inngest.send({
        name: "user/signup",
        data: {
          email: user.email,
        },
      });
    } catch (e) {
      console.warn("Failed to send Inngest event user/signup", e?.message)
    }

    //Creating a JWT Token
    const token = jwt.sign(
      { _id: user._id, role: user.role },
      process.env.JWT_SECRET
    );
    res.json({ user, token });
  } catch (error) {
    if (error?.code === 11000) {
      return res.status(409).json({ error: "Email already registered" })
    }
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: "User not found" });
    }
    const ismatch = await bcrypt.compare(password, user.password);
    if (!ismatch) {
      return res.status(401).json({ error: "Invalid Credential" });
    }
    //Creating a JWT Token
    const token = jwt.sign(
      { _id: user._id, role: user.role },
      process.env.JWT_SECRET
    );
    res.json({ user, token });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const logout = async (req, res) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Unauthorized" });
    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
      if (err) return res.status(401).json({ error: "Unauthorized" });
      res.json({message : "Logout Successfully"})
    });
  } catch (error) {
     res.status(500).json({error : "Unauthorized"})
  }
  
};


export const updateuser = async(req,res)=>{
   const{skills=[],role,email} = req.body
   try {
       if(req.user?.role !== "admin"){
         return res.status(403).json({error:"Forbidden"})
       }
        const user = await User.findOne({email})
       if(!user) return res.status(401).json({error : "Forbidden"})
        await User.updateOne({email},{skills:skills.length?skills:user.skills,role},)
      return res.json({message:"User Updated Successfully"})
   } catch (error) {
       res.status(500).json({error:"User is not Updated successfully"})
   }
}

export const  getuser = async(req,res)=>{
    try {
    if(req.user?.role !=="admin"){
            return res.status(403).json({error:"Forbidden"})
        }

        const userdata = await User.find().select("-password")
        return res.json(userdata)
    } catch (error) {
    return res.status(403).json({error:"Forbidden"})
    }
}
