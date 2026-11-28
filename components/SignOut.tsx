"use client";
import {useRouter} from "next/navigation";
import {createClient} from "@/lib/supabase/client";
export default function SignOut(){const router=useRouter();return <button className="signout" onClick={async()=>{const s=createClient();await s.auth.signOut();router.push("/");router.refresh()}}>Sign out</button>}
