import {inngest} from "../client.js"
import User from "../../models/user.js"
import { NonRetriableError } from "inngest"
import { sendmail } from "../../utils/send-mailer.js"

export const onusersignup = inngest.createFunction(
    {id:"User-Signup" , retries:2},
    {event:"user/signup"},

    async({event,step})=>{
        try{
        const dbUser =  await step.run("fetch-user" , async () => {
            const{email} = event.data;
            const UserObject = await User.findOne({email})

            if(!UserObject) {
                throw new NonRetriableError("The User Does Not exist in the database")
            }
            return UserObject
         })
         await step.run("Welcome-message",async()=>{
            const subject = "Welcome To the App"
            const message = `Hi,
            \n\n
            Thanks For signing up.
            We are glad to have you!`
            await sendmail(dbUser.email,subject,message)
         })
         return {success : true}
        }catch(error){
             console.error("Error Running  step",error.message)
              return {success:false}
            }
    }
)