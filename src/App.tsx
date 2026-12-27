import "./App.css";
import { HeroUIProvider } from "@heroui/react";
import { ToastProvider } from "@heroui/toast";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./Layouts/MainLayout";
import AuthLayout from "./Layouts/AuthLayout";
import Feed from "./pages/feed";
import Profile from "./pages/profile";
import NotFound from "./pages/NotFound";
import Signin from "./pages/Signin";
import Signup from "./pages/Signup";
import GuestRoute from "./protectedRoutes/GuestRoute";
import ProtectedRoute from "./protectedRoutes/protectedRoute";
import {AuthContextProvider} from "./contexts/authContext";
import PostDetails from "./pages/postDetails";
import{QueryClientProvider , QueryClient}from"@tanstack/react-query"

const router = createBrowserRouter([
  {
    path: "",
    element: <MainLayout />,
    children: [
      { index: true, element: <ProtectedRoute><Feed /></ProtectedRoute> },
      { path: "post/:postId", element: <ProtectedRoute><PostDetails /></ProtectedRoute> },
      { path: "profile", element: <ProtectedRoute><Profile /></ProtectedRoute> },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    path: "auth",
    element: <AuthLayout />,
    children: [
      { path: "signin", element: <GuestRoute><Signin /></GuestRoute> },
      { path: "signup", element: <GuestRoute><Signup /></GuestRoute> },
    ],
  },
]);

const queryClient =new QueryClient();
function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthContextProvider>
      <HeroUIProvider>
      <ToastProvider placement="top-center" />
      <RouterProvider router={router} />
    </HeroUIProvider>
    </AuthContextProvider>
    </QueryClientProvider>
    
  );
}

export default App;
