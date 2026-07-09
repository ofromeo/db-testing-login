"use client";

import { Briefcase } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Avatar, AvatarFallback } from "./ui/avatar";

import { useSession } from "@/lib/auth/auth-client";
import SignOutButton from "./ui/sign-out-btn";


export default function Navbar() {
    const {data : session} = useSession();

    return (
        <nav className="flex items-center justify-between border-b border-gray-200 bg-black px-4 py-2">
            {/* Left section (e.g., Logo) */}
            <div className="flex items-center">
                <Link href="/" className="flex items-center gap-2 text-xl font-semibold text-primary">
                <Briefcase />
                MadeCents
                </Link>
            </div>
            {/* Right section (e.g., Nav Items) */}
            {session?.user ? (
                <div className="flex items-center gap-4 justify-end">
                    <div>
                        <Link href={"/"}>
                        <Button variant={"ghost"}
                        className={"text-white hover:text-black"}>
                            Home
                        </Button>
                        </Link>
                    </div>
                    <div>
                        <DropdownMenu>
                            <DropdownMenuTrigger render={<Button variant={"outline"} className={"flex items-center gap-2"}/>}>
                                <Avatar>
                                    <AvatarFallback className={"bg-primary text-black"}>
                                        {session.user.name[0].toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                            </DropdownMenuTrigger>

                            <DropdownMenuContent className={"w-56"} align="end">
                                <DropdownMenuGroup>
                                    <DropdownMenuLabel className={"font-normal"}>
                                        <div className="flex flex-col space-y-1">
                                            <p className="text-sm font-medium leading-none">
                                                {session.user.name}
                                            </p>
                                            <p className="text-xs leading-none text-muted-foreground">
                                                {session.user.email}
                                            </p>
                                        </div>
                                    </DropdownMenuLabel>
                                </DropdownMenuGroup>
                                <SignOutButton />
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
            ) : (
                <div className="flex items-center gap-4 justify-end">

                    <Link href={"/sign-up"}>
                    <Button className={"bg-white hover:bg-red-100"}>
                    Start for free
                    </Button>
                    </Link>
                    <Link href={"/sign-in"}>
                    <Button className={"bg-white hover:bg-red-100"}>
                    Login
                    </Button>
                    </Link>
                </div>
            )}
        </nav>
    )
}