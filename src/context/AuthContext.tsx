import React, { createContext, useContext, useEffect, useState } from "react";
import { supabase } from "../libs/supabase";

const AuthContext=createContext<any>(null)
export function AuthProvider({children}:{children:React.ReactNode})
{
    const [loading, setLoading] = useState(true);
    const [user,setUser]=useState<any>(null)
    useEffect(()=>{
        supabase.auth.getUser().then(({data})=>{
            setUser(data.user)
             setLoading(false);
        })



        const {data:{subscription},}=supabase.auth.onAuthStateChange((_,session)=>{
            setUser(session?.user ??null)
        });
        return ()=>subscription.unsubscribe()
    },[])
    return (
        <AuthContext.Provider value={{user,loading}}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth()
{
    return useContext(AuthContext)
}