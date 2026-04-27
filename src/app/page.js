import BreakingNews from "@/Components/BreakingNews";
import HomePage from "@/Components/Homepage/HomePage";
import Header from "@/Components/Shared/Header";
import Navbar from "@/Components/Shared/Navbar";
import Image from "next/image";

export default function Home() {
  return <div>
    <Header></Header>
    <BreakingNews></BreakingNews>
    <Navbar></Navbar>
    <HomePage></HomePage>
  </div>;
}
