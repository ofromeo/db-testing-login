"use client";

import { Button } from "@/components/ui/button"
import { ArrowRight, Bold } from "lucide-react"
import Link from "next/link"
import { StarfieldBackground } from "@/components/ui/starfield"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import Image from "next/image";
import { useSession } from "@/lib/auth/auth-client";


export default function Home() {
  const {data : session} = useSession();
   

  return (
    <div className="flex min-h-screen flex-col">
      {session?.user ? (
        <div>
          <h1>
            Welcome Back!
          </h1>
        </div>
      ) : (
        
        <main className="flex-1">
                <section className="container mx-auto px-4 py-32">
                  <div className="mx-auto max-w-4xl text-center">
                    <div className="flex justify-center items-center h-full w-full">
                      <Avatar className="h-55 w-55">
                        <AvatarImage src={"/images/profile_pic.jpeg"} />
                        <AvatarFallback>O</AvatarFallback>
                      </Avatar>
                    </div>
                    <h1 className="text-pink-500 mb-6 text-6xl font-bold">
                      <strong>Looking for something better?</strong>
                    </h1>

                    <div>
                      <Link href={"/sign-up"}>
                        <Button size="lg" className="h-12 px-8 text-lg font-medium">
                          Start for Free
                          <ArrowRight className="ml-2"/>
                        </Button>
                      </Link>
                    </div>
                  </div>
                </section>
              </main>
      )}
      

    </div>
  )
}
