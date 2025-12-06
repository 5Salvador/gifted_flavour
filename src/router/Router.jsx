import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Layout from "../layout/Layout";
import Contact from "../pages/Contact/Contact";

const router = createBrowserRouter([
  {
    element: <Layout />,
    children:[
      {
        path: "/",
        element: <App />
      },
      {
        path: "/contact",
        element: <Contact />
      }
    ]
  }
]);

export default router;