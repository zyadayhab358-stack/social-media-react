import { Input } from "@heroui/input";
import { addToast, Button } from "@heroui/react";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Link } from "react-router-dom";
import axios from "axios";
import { EyeSlashFilledIcon } from "../components/icons/EyeSlashFilledIcon";
import { EyeFilledIcon } from "../components/icons/EyeFilledIcon";
import { schema, type SigninData } from "../schemas/signinSchema";
import { authContext } from "../contexts/authContext";

export default function Signin() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoading, setisLoading] = useState(false);
  const { setIsAuthenticated } = useContext(authContext);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm<SigninData>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(schema),
  });

  function handleSignin(data: SigninData) {
    setisLoading(true);

    axios
      .post("https://route-posts.routemisr.com/users/signin", data)
      .then((res) => {
        addToast({
          title: "Success",
          description: <p className="capitalize">{res.data.message}</p>,
          color: "success",
        });
        localStorage.setItem("token", res.data.data.token);
        // GuestRoute redirects to "/" as soon as isAuthenticated becomes true
        setIsAuthenticated(true);
      })
      .catch((err) => {
        addToast({
          title: "Error",
          description: (
            <p className="capitalize">
              {err.response ? err.response.data.message : err.message}
            </p>
          ),
          color: "danger",
        });
      })
      .finally(() => {
        setisLoading(false);
      });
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
      <h1 className="text-center text-3xl font-bold">Sign in</h1>

      <form onSubmit={handleSubmit(handleSignin)} className="grid gap-6">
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

        <Button isLoading={isLoading} type="submit" color="primary">
          Sign in
        </Button>
      </form>

      <p className="text-center text-sm text-zinc-400">
        Don&apos;t have an account?{" "}
        <Link to="/auth/signup" className="text-violet-400 hover:text-violet-300 font-medium">
          Sign up
        </Link>
      </p>
    </div>
  );
}