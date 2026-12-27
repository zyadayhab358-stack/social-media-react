import { Navigate } from "react-router-dom";
import { useContext, type ReactNode } from "react";
import { authContext } from "../contexts/authContext";

type GuestRouteProps = {
  children: ReactNode;
};

export default function GuestRoute({ children }: GuestRouteProps) {
  const { isAuthenticated} = useContext(authContext)
  return isAuthenticated ? <Navigate to="/" /> : children;
}