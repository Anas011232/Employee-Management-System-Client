import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Home from './Home/Home.jsx';
import MainLayout from './MainLayout/MainLayout.jsx';

import Register from './Register/Register.jsx';
import Dashboard from './Dashboard/Dashboard.jsx';
import PrivateRoute from './PrivateRoute/PrivateRoute.jsx';
import ContactUs from './ContactUs/ContactUs.jsx';
import AuthProvider from './Authentication/AuthProvider.jsx';
import Login from './Login/Login.jsx';
import WorkSheet from './WorkSheet/WorkSheet.jsx';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import PaymentHistory from './PaymentHistory/PaymentHistory.jsx';
import EmployeeList from './EmployeeList/EmployeeList.jsx';
import EmployeeDetails from './EmployeeDetails/EmployeeDetails.jsx';
import Progress from './Progress/Progress.jsx';
import AllEmployeeList from './AllEmployeeList/AllEmployeeList.jsx';
import Payroll from './Payroll/Payroll.jsx';
import NotFound from './NotFound/NotFound.jsx';
import { ThemeProvider } from './ThemeContext/ThemeContext.jsx';

const queryClient = new QueryClient();

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    children: [
      { index: true, element: <MainLayout /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "contact-us", element: <ContactUs /> },
      {
        path: "dashboard",
        element: <PrivateRoute><Dashboard /></PrivateRoute>,
        children: [
          { path: "work-sheet", element: <WorkSheet /> },
          { path: "payment-history", element: <PaymentHistory /> },
          { path: "employee-list", element: <PrivateRoute role="HR"><EmployeeList /></PrivateRoute> },
          { path: "details/:slug", element: <PrivateRoute role="HR"><EmployeeDetails /></PrivateRoute> },
          { path: "progress", element: <PrivateRoute role="HR"><Progress /></PrivateRoute> },

          // Admin routes
          { path: "all-employee-list", element: <PrivateRoute role="Admin"><AllEmployeeList /></PrivateRoute> },
          { path: "payroll", element: <PrivateRoute role="Admin"><Payroll /></PrivateRoute> },

        ]
      },

      {
        path: "*",
        Component: NotFound
      }

    ]

  }
]);


createRoot(document.getElementById('root')).render(
   <StrictMode>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <ThemeProvider> {/* ✅ Wrap your app with ThemeProvider */}
          <RouterProvider router={router} />
        </ThemeProvider>
      </AuthProvider>
    </QueryClientProvider>
  </StrictMode>,
)
