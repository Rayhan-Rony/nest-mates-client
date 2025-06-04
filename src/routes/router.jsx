import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/mainlayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import FeaturedPostDetails from "../pages/FeaturedPostDetails";
import LoadingPage from "../pages/LoadingPage";
import PrivateRoutes from "./PrivateRoutes";
import AddToFindRoommate from "../pages/AddToFindRoommate";
import BrowseListings from "../pages/BrowseListings";
import MyListings from "../pages/MyListings";
import UpdatePage from "../pages/UpdatePage";
import ErrorPage from "../pages/ErrorPage";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    errorElement: <ErrorPage></ErrorPage>,
    hydrateFallbackElement: <LoadingPage></LoadingPage>,
    children: [
      {
        index: true,
        loader: () =>
          fetch("https://nest-mates-server.vercel.app/featuredPost"),
        Component: Home,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/signup",
        Component: SignUp,
      },
      {
        path: "/featuredPostDetails/:id",
        loader: ({ params }) =>
          fetch(
            `https://nest-mates-server.vercel.app/featuredPost/${params.id}`
          ),
        element: (
          <PrivateRoutes>
            <FeaturedPostDetails></FeaturedPostDetails>
          </PrivateRoutes>
        ),
      },
      {
        path: "/addToFindRoommate",
        element: (
          <PrivateRoutes>
            <AddToFindRoommate></AddToFindRoommate>
          </PrivateRoutes>
        ),
      },
      {
        path: "/browseListings",
        loader: () =>
          fetch("https://nest-mates-server.vercel.app/browseListing"),
        element: <BrowseListings></BrowseListings>,
      },
      {
        path: "/myListings",

        element: (
          <PrivateRoutes>
            <MyListings></MyListings>
          </PrivateRoutes>
        ),
      },
      {
        path: "/updatePage/:id",

        element: (
          <PrivateRoutes>
            <UpdatePage></UpdatePage>
          </PrivateRoutes>
        ),
      },
    ],
  },
]);

export default router;
