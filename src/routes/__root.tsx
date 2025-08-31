// import * as React from 'react'
import { Outlet, createRootRoute } from '@tanstack/react-router'
import "../ui/Style.css"
import {useEffect, useState} from "react";
import type {UserData} from "../data/user/user.type.ts";
import {onAuthStateChanged} from "../authService/FirebaseAuthService.ts";
import {LoginUserContext} from "../context/LoginUserContext.tsx";
export const Route = createRootRoute({
  component: RootComponent,
})

function RootComponent() {
  const [loginUser, setloginUser] = useState<UserData|null|undefined>(undefined);

  useEffect(()=>{
    onAuthStateChanged(setloginUser);

  },[]);


  return (
      <LoginUserContext.Provider value={loginUser}>
      <Outlet />
      </LoginUserContext.Provider>
  )
}
