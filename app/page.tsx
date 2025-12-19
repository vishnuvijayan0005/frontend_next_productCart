import Image from "next/image";
import ProductCard from "./components/Productcard";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Login from "./login/page";
import { redirect } from "next/navigation";
export default function Homedirect() {
    redirect("/login");
  return ;
}
