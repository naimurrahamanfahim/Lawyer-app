import { Root } from "../pages/Root";
import { About } from "../pages/About";
import Error from "../pages/Error";
import Home from "../pages/Home";
import Lawyers from "../pages/lawyers/Lawyers";
import BookingHistory from "../pages/lawyers/BookingHistory";
import Contact from "../pages/contact";

const routes = [
  {
    path: "/",
    element: <Root />,   // layout
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "about",
        element: <About />,
      },

      // ❗ catch all ভুল URL
      {
        path: "*",
        element: <Error />,
      },
      {
  path: "lawyers",
  element: <Lawyers />,
},
{
    path: "lawyers/:id",
    element: <Lawyers />, 
},
{
  path: "booking-history",
  element: <BookingHistory />,
},
{
  path:"contact",
  element: <Contact />,
}
    ],
  },
];

export default routes;