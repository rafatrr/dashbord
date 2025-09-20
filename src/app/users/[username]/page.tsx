import React from "react";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
  Sheet,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import CardList from "@/components/CardList";
import { BadgeCheck, Candy, Citrus, Shield } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import EditUser from "@/components/EditUser";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import AppLineCart from "@/components/AppLineCart";

const SingleUserPage = () => {
  return (
    <div>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Dashboard</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="/users">Users</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage >Rafat khtab</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      {/* Container */}
      <div className="mt-4 flex flex-col xl:flex-row gap-8">
        {/* Lift */}
        <div className="w-full xl:w-1/3  space-y-6">
          {/* user paes container */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <h1 className="text-xl font-semibold">User padges</h1>
            <div className="flex gap-4 mt-4 ">
              <HoverCard>
                <HoverCardTrigger>
                  <BadgeCheck
                    size={37}
                    className="rounded-full bg-blue-500/30  border-1 p-2 border-blue-500 "
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Verified Uesr</h1>
                  <p className="text-sm text-muted-foreground">
                    this user has been verified by the admin.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Shield
                    size={37}
                    className="rounded-full bg-green-500/30  border-1 p-2 border-green-500 "
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Admin</h1>
                  <p className="text-sm text-muted-foreground">
                    Admin users have sccess to all features and can manage
                    users.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Candy
                    size={37}
                    className="rounded-full bg-purple-500/30  border-1 p-2 border-blue-500 "
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Awarded</h1>
                  <p className="text-sm text-muted-foreground">
                    this user has been awarded for their contributions.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Citrus
                    size={37}
                    className="rounded-full bg-orange-500/30  border-1 p-2 border-blue-500 "
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">Popular</h1>
                  <p className="text-sm text-muted-foreground">
                    this user has been Popular in the community
                  </p>
                </HoverCardContent>
              </HoverCard>
            </div>
          </div>
          {/* information container */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <div className="flex items-center justify-between ">
              <h1 className="text-xl font-semibold">User Information</h1>
              <Sheet>
                <SheetTrigger asChild>
                  <Button className="" >Edit User</Button>               
                </SheetTrigger>
                <EditUser/>
              </Sheet>
            </div>
            <div className=" space-y-4 mt-4 ">
              <div className="flex flex-col gap-2 mb-8 ">
                <p className="text-sm text-muted-foreground">
                  Profile copletion
                </p>
                <Progress value={70} />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">User name :</span>
                <span>Rafat.khtab</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">Email :</span>
                <span>Rafat0khtab@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">Phone :</span>
                <span>534 087 3406</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">Location :</span>
                <span>turkye.bursa</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">Role :</span>
                <Badge>Admin</Badge>
              </div>
            </div>
            <p className="text-sm mt-4 text-muted-foreground">
              Joined on 2025.01.01
            </p>
          </div>
          {/* card list container */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <CardList title="Recent Transactions" />
          </div>
        </div>
        {/* Right */}
        <div className="w-full xl:w-2/3 space-y-6">
          {/* user card container */}
          <div className="bg-primary-foreground p-4 rounded-lg space-y-2">
            <div className="flex items-center gap-2">
              <Avatar className="size-6">
                <AvatarImage src="/vercel.svg"/>
                <AvatarFallback>Rk</AvatarFallback> 
              </Avatar>
              <h1 className="text-xl font-semibold">Rafat Khtab</h1>
            </div>
            <p className="text-sm text-muted-foreground">Lorem ipsum dolor sit amet consectetur adipisicing 
              elit. Voluptate incidunt, earum vero quaerat voluptates error numqu
              am voluptatibus dolore, omnis perferendis, rem eaque exercit
              ationem nostrum dolor doloremque? Omnis dolores voluptatem architecto.</p>


          </div>

          {/* Chart container */}
          <div className="bg-primary-foreground p-4 rounded-lg">
              <h1 className="text-xl font-semibold">User Activity</h1>

            <AppLineCart/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SingleUserPage;
