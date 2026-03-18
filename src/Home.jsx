import { useMutation } from "@tanstack/react-query";
import Navbar from "./NavBar/Navbar";
import SidebarMenu from "./SideBarMenu/Sidebar";
import { Outlet, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useQuery } from '@tanstack/react-query'

export default function Home() {

  return (
    <div className="flex flex-col h-screen">
      <div className="w-full">
        <Navbar />
      </div>

      <div className="flex flex-1 overflow-hidden">
        <div className="w-64 bg-gray-100">
          <SidebarMenu />
        </div>

        <div className="flex-1 p-6 overflow-auto bg-white">
          <Outlet />
        </div>
      </div>
    </div>
  );
}