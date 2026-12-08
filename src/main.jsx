import { StrictMode, lazy } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Applay from "../Applay/Applay.jsx";
const Features = lazy(() => import("./features.jsx"));
const AskQuestion = lazy(() => import("./FAQ.jsx"));
const About = lazy(() => import("./About.jsx"));
const Signup = lazy(() => import("./UserAutho/signup.jsx"));
const Login = lazy(() => import("./UserAutho/login.jsx"));
const Dashboard = lazy(() => import("./userProfile/userprofile.jsx"));
const MockInterviews = lazy(() => import("./userProfile/mockinterview.jsx"));
const Progress = lazy(() => import("./userProfile/progres.jsx"));
const Performance = lazy(() => import("./userProfile/performans.jsx"));
const Settings = lazy(() => import("./userProfile/setting.jsx"));
const Support = lazy(() => import("./userProfile/support.jsx"));
const Interview = lazy(() => import("./Ai_inerview.jsx"));
const OTPVerification = lazy(() => import("./UserAutho/otpverification.jsx"));
const ForgotPassword = lazy(() => import("./UserAutho/forgetpassword.jsx"));
const ResetPassword = lazy(() => import("./UserAutho/RedetPassword.jsx"));
import Home from "./Home.jsx";

const Root = createBrowserRouter([
  {
    path: "/",
    element: <Applay />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/features",
        element: <Features />,
      },
      {
        path: "/about",
        element: <About />,
      },
      {
        path: "/faq",
        element: <AskQuestion />,
      },
      {
        path: "/signup",
        element: <Signup />,
      },
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/Dashboard",
        element: <Dashboard />,
      },
      {
        path: "/MockInterviews",
        element: <MockInterviews />,
      },
      {
        path: "/Progress",
        element: <Progress />,
      },
      {
        path: "/Performance",
        element: <Performance />,
      },
      {
        path: "/Settings",
        element: <Settings />,
      },
      {
        path: "/Support",
        element: <Support />,
      },
      {
        path: "/Interview",
        element: <Interview />,
      },
      {
        path: "/OTPVerification",
        element: <OTPVerification />,
      },
      {
        path: "/ForgotPassword",
        element: <ForgotPassword />,
      },
      {
        path: "/ResetPassword",
        element: <ResetPassword />,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={Root} />
  </StrictMode>,
);
