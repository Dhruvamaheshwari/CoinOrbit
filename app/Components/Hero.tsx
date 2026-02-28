/** @format */

'use client';

import React from "react";
import { SecondaryButton } from "./Button";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

const Hero = () => {

    const session = useSession();
    const router = useRouter(); 

  return (
    <div>
      <div className="text-5xl font-bold">
        The Indian Cryptocurrency ,{" "}
        <span className="text-blue-600">Revolution</span>
      </div>
      <div className="mt-10 text-center text-lg">
        Create a frictionless wallrt from India with just a Google Account.
      </div>
      <div className="mt-3 font-semibold text-center text-lg">
        Convert your INR into Cryptocurrency
      </div>
      <div className=" w-60 text-center mx-auto mt-9 h-10 pt-1 rounded-lg font-bold flex">
        {session.data?.user ?<SecondaryButton onClick={()=>router.push('/dashboard')} >
          Go To the DashBord
        </SecondaryButton> : <SecondaryButton onClick={() => signIn("google")}>
          Sign Up with Google 
        </SecondaryButton>}
      </div>
    </div>
  );
};

export default Hero;
