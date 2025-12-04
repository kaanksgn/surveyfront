import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

import {useNavigate} from "react-router-dom";
import { useState } from "react";


export default function LoginPage() {
  const navigate = useNavigate();
  const userCheck =[
    {email: "test@test.com", password:"12345"}
  ];

  const [email,setEmail] = useState("");
  const [password,setPassword] = useState("");
  const [error,setError] = useState("");

  const handleSignIn = () =>{
    const found= userCheck.find(u=>u.email === email && u.password === password);

    if(found){
      navigate("/dashboard")
    }else{
      setError("Wrong Email or Password");
    }

  };

  return (
    <div className="w-full h-screen bg-white flex flex-col">
      <header className="w-full h-20 bg-gray-800 rounded-b-lg shadow"></header>

      <main className="flex-1 flex items-center justify-center">
        <Card className="w-[420px] p-6 rounded-2xl shadow-lg">
          <h2 className="text-center text-sm mb-4">DefineX Survey Tool</h2>

          <CardContent className="flex flex-col space-y-4">
            <div>
              <label className="text-xs block mb-1">Email</label>
              <Input value={email} onChange={e=> setEmail(e.target.value)} placeholder="admin@teamdefinex.com" className="mt-0" />
            </div>

            <div>
              <label className="text-xs block mb-1">Password</label>
              <Input value={password} onChange={p=> setPassword(p.target.value)} type="password" placeholder="*****" className="mt-0" />
            </div>

       {error && (
              <p className="text-red-600 text-xs text-center">{error}</p>
            )}
            <Button onClick={handleSignIn} className="w-full py-2">Sign In</Button>


          </CardContent>
        </Card>
      </main>
    </div>
  );
}
