"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { signUp } from "@/lib/auth/auth-client";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";


export default function SignUp() {
    const [name, setName ] = useState("");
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
            const result = await signUp.email({
                name,
                email,
                password,
            });

            if (result.error) {
                setError(result.error.message ?? "Failed to sign up")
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
                    Sign Up
                </CardTitle>
                <CardDescription>
                    Create an account to start tracking your job applications
                </CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
                <CardContent>
                    {error && (
                        <div className="rounded-md bg-destructive/15 p-3 text-sm text-destructive">{error}</div>
                    )}
                    <div>
                        <Label htmlFor="name">Name</Label>
                        <Input id="name" type="text" placeholder="John Dope" 
                        value={name}
                        onChange={(e) => setName(e.target.value)} 
                        required/>
                    </div>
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
                <CardFooter>
                    <Button type="submit" disabled={loading}>
                        {loading ? "Creating account..." : "Sign Up"}
                    </Button>
                    <p>Already have an account? <Link href="/sign-in">Sign In</Link></p>
                </CardFooter>
            </form>
        </Card>
        </div>

    </div>
);}