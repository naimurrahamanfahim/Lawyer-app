import { Outlet } from "react-router-dom";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Banner } from "../components/Banner";

export const Root = () => {
  return (
    <>
      <Navbar />
      <Banner/>
      <Outlet />
      <Footer />
    </>
  );
};