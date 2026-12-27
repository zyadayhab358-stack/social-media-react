import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";
import { Button } from "@heroui/react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { EyeSlashFilledIcon } from "../components/icons/EyeSlashFilledIcon";
import { EyeFilledIcon } from "../components/icons/EyeFilledIcon";
import { schema, type SignupData } from "../schemas/signUpSchema";
import axios from "axios";
import { addToast } from "@heroui/react";
import { Link, useNavigate } from "react-router-dom";
// import { success } from "zod";
// import { Alert } from "@heroui/react";
// import { use } from "framer-motion/client";
// import { log } from "node:console";

export default function Signup() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const navgate = useNavigate()
  // const [sucessMsg, setsucessMsg] = useState()
  // const [errorMsg, seterrorMsg] = useState()
  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<SignupData>({
    defaultValues: {
      name: "",
      email: "",
      dateOfBirth: "",
      gender: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(schema),
  });

      function handleSignUp(data: SignupData) {
        setisLoading(true);
        // setsucessMsg("");
        // seterrorMsg("");
   
     axios.post("https://route-posts.routemisr.com/users/signup",data).then((res)=>{
        // setsucessMsg(res.data.message);
           addToast({
              title: "Sucess",
              description:<p className="capitalize">{ res.data.message}</p> ,
              color:"success",
            })
           navgate("/auth/signin")
     }).catch((err)=>{
      if(err.response){
        // seterrorMsg(err.response.data.message);
        addToast({
              title: "Error",
              description:<p className="capitalize">{err.response.data.message }</p> ,
              color:"danger",
            })
        
      }else{
        // seterrorMsg(err.message);
           addToast({
              title: "Error",
              description:<p className="capitalize">{err.message}</p>,
              color:"danger",
            })
        
      }

     }).finally(()=>{
      setisLoading(false)

     })
  
  }

  const toggleVisibility = () => setIsVisible(!isVisible);

  const eyeButton = (
    <button
      aria-label="toggle password visibility"
      className="focus:outline-solid outline-transparent"
      type="button"
      onClick={toggleVisibility}
    >
      {isVisible ? (
        <EyeSlashFilledIcon className="text-2xl text-default-400 pointer-events-none" />
      ) : (
        <EyeFilledIcon className="text-2xl text-default-400 pointer-events-none" />
      )}
    </button>
  );

  return (
    <div className="grid gap-6">
      <h1 className="text-center text-3xl font-bold">Signup</h1>

      <form onSubmit={handleSubmit(handleSignUp)} className="grid gap-6">
        <Input
          label="Name"
          labelPlacement="outside-top"
          classNames={{ label: "text-white" }}
          type="text"
          validationBehavior="aria"
          placeholder="Your full name"
          {...register("name")}
          isInvalid={!!errors.name?.message}
          errorMessage={errors.name?.message}
        />

        <Input
          label="Email"
          labelPlacement="outside-top"
          classNames={{ label: "text-white" }}
          type="email"
          validationBehavior="aria"
          placeholder="name@example.com"
          {...register("email")}
          isInvalid={!!errors.email?.message}
          errorMessage={errors.email?.message}
        />

        <Input
          label="Date of birth"
          labelPlacement="outside-top"
          classNames={{ label: "text-white" }}
          type="date"
          validationBehavior="aria"
          {...register("dateOfBirth")}
          isInvalid={!!errors.dateOfBirth?.message}
          errorMessage={errors.dateOfBirth?.message}
        />

        <Select
          label="Gender"
          labelPlacement="outside-top"
          placeholder="Select Your Gender"
          classNames={{ label: "text-white" }}
          {...register("gender")}
          isInvalid={!!errors.gender?.message}
          errorMessage={errors.gender?.message}
        >
          <SelectItem key="male">Male</SelectItem>
          <SelectItem key="female">Female</SelectItem>
        </Select>

        <Input
          label="Password"
          labelPlacement="outside-top"
          classNames={{ label: "text-white" }}
          type={isVisible ? "text" : "password"}
          validationBehavior="aria"
          placeholder="*************"
          {...register("password")}
          isInvalid={!!errors.password?.message}
          errorMessage={errors.password?.message}
          endContent={eyeButton}
        />

        <Input
          label="Confirm Password"
          labelPlacement="outside-top"
          classNames={{ label: "text-white" }}
          type={isVisible ? "text" : "password"}
          validationBehavior="aria"
          placeholder="************"
          {...register("rePassword")}
          isInvalid={!!errors.rePassword?.message}
          errorMessage={errors.rePassword?.message}
          endContent={eyeButton}
        />
        <Button isLoading={isLoading} type="submit" color="primary">
          Sign Up </Button>
          
         
      </form>
            <p className="text-center text-sm text-zinc-400">
        Already have an account?{" "}
        <Link to="/auth/signin" className="text-violet-400 hover:text-violet-300 font-medium">
          Sign in
        </Link>
      </p>
    </div>
  );
}