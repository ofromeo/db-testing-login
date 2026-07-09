"use client";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { signIn } from "@/lib/auth/auth-client"
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { StarfieldBackground } from "@/components/ui/starfield"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function SignUp() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const router = useRouter();

    async function handleSubmit(e: React.SubmitEvent) {
        e.preventDefault();

        setError("");
        setLoading(true);

        try {
            const result = await signIn.email({
                email,
                password,
            });

            if (result.error) {
                setError(result.error.message ?? "Failed to sign in")
            } else {
                router.push("/")
            }
        } catch(err) {
            setError("An Unexpected error occurred");
        } finally {
            setLoading(false);
        }
    }

    return (
    <div className="flex min-h-[calc(100vb-4rem)] items-center justify-center p-4">

 
        <div className="flex min-h-[calc(100vb-4rem)] items-center justify-center p-4">
        <Card className="bg-transparent">
            <CardHeader>
                <CardTitle>
                    Sign In
                </CardTitle>
                <CardDescription>
                    Sign into your account to start tracking your job applications
                </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
                <CardContent>
                    {error && (
                        <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">{error}</div>
                    )}
                    <div>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" type="email" placeholder="John@dope.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)} 
                        required/>
                    </div>
                    <div className="py-4">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" type="password" placeholder="*********"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)} 
                        required/>
                    </div>
                </CardContent>
                <CardFooter >
                    <Button type="submit" disabled={loading}>
                        {loading ? "Signing in..." : "Sign In"}
                    </Button>
                    
                    <p className="text-center text-sm text-gray-600">
                    Don't have an account?{""}
                        <Link href="/sign-up" className="font-medium text-primary hover:underline">
                          Sign Up
                        </Link>
                        </p>
 
                </CardFooter>
            </form>
        </Card>
        </div>

    </div>
);}