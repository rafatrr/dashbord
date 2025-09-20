import { Avatar, AvatarFallback, AvatarImage } from "@radix-ui/react-avatar";
import { LogOut, Moon, Settings, SquareMenu, User } from "lucide-react";
import Link from "next/link";
import React from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import { ModeToggle } from "./ThemeMode";
import { SidebarTrigger } from "./ui/sidebar";
import Bread from "./Bread";

const Navbar = () => {
  return (
    <nav className="p-4 flex justify-between items-center sticky top-0 bg-background z-10 ">
      {/* left */}
      <SidebarTrigger/>

        <Bread/>

      {/* right */}
      <div className="flex items-center gap-4">

        {/* darkmode */}
        <ModeToggle />


        <DropdownMenu>
          <DropdownMenuTrigger>
            <Avatar>
              <AvatarImage
                className="w-8 h-8 rounded-full "
                src="https://github.com/shadcn.png"
              />
              <AvatarFallback>CN</AvatarFallback>
            </Avatar>
          </DropdownMenuTrigger>
          <DropdownMenuContent sideOffset={10}>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              {" "}
              <User className="h-[1.2rem] w-[1.2rem] mr-2" /> Profile{" "}
            </DropdownMenuItem>
            <DropdownMenuItem>
              {" "}
              <Settings className="h-[1.2rem] w-[1.2rem] mr-2" /> Settings{" "}
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive">
              {" "}
              <LogOut className="h-[1.2rem] w-[1.2rem] mr-2" /> Logout
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

      
      </div>
    </nav>
  );
};

export default Navbar;
