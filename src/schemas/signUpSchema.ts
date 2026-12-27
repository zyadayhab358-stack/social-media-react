

import { calculateAge } from "../helpers/date";
import * as zod  from "zod";


export const schema = zod.object({
  name:zod.string().nonempty("name is requird").min(2,"name must be latest 2").max(20,"name must be most 20"),
  email:zod.string().nonempty("email is requird").regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,"Please enter a valid email address."),
  dateOfBirth:zod.string().nonempty("Date of Birth is requird").refine((date)=>{
    const age=calculateAge(date);
    return age>=18;
  },"you must be at latest 18 years"),
 gender :zod.string().nonempty("gender is requird").regex(/^(male|female)$/i,"Please select a valid gender."),
  password:zod.string().nonempty("password is requird").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,"Password must be at least 8 characters, including uppercase, lowercase, number, and special character."),

  rePassword:zod.string().nonempty("repassword is requird"),

}).refine(
  (data) => data.password === data.rePassword,
  {
    message: "Password and confirm password must match",
    path: ["rePassword"],
  }
);
export type SignupData=zod.infer<typeof schema>