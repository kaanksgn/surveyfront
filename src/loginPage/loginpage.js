import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function LoginPage() {
  return (
    <div className="w-full h-screen bg-white flex flex-col">
      <header className="w-full h-20 bg-gray-800 rounded-b-lg shadow"></header>

      <main className="flex-1 flex items-center justify-center">
        <Card className="w-[420px] p-6 rounded-2xl shadow-lg">
          <h2 className="text-center text-sm mb-4">DefineX Survey Tool</h2>

          <CardContent className="flex flex-col space-y-4">
            <div>
              <label className="text-xs block mb-1">Email</label>
              <Input placeholder="admin@teamdefinex.com" className="mt-0" />
            </div>

            <div>
              <label className="text-xs block mb-1">Password</label>
              <Input type="password" placeholder="*****" className="mt-0" />
            </div>

            <Button className="w-full py-2">SignIn</Button>

            <Button variant="outline" className="w-full py-2">SignUp</Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
