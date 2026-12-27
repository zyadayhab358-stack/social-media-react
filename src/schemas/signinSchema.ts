import * as zod from "zod";

export const schema = zod.object({
  email: zod
    .string()
    .nonempty("Email is required")
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "Please enter a valid email address."),
  // Sign in only needs a value; strength rules belong to sign up.
  password: zod.string().nonempty("Password is required"),
});

export type SigninData = zod.infer<typeof schema>;