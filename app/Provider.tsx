
'use client';


import { SessionProvider } from 'next-auth/react'
import React, { ReactNode } from 'react'

const Provider = ({children} : {children:React.ReactNode}) => {
  return (
    <SessionProvider>
        {children}
    </SessionProvider>
  )
}

export default Provider