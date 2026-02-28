"use client";


import { signIn, signOut, useSession } from 'next-auth/react'
import React from 'react'
import { PrimaryButton } from './Button';

const Appbar = () => {
    const session = useSession();
    return (
        <div className='flex justify-between m-5 border-b-2'>
            <div className='text-4xl font-bold cursor-cell'>
                CoinOrbit
            </div>
            <div>
                {session.data?.user ? <PrimaryButton onClick={() => { signOut() }}>
                    Logout</PrimaryButton> :
                    <PrimaryButton onClick={() => { signIn() }}>
                        SignIn</PrimaryButton>}
            </div>
        </div>
    )
}

export default Appbar