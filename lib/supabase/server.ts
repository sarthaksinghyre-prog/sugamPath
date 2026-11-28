import {cookies} from "next/headers";
import {createServerClient} from "@supabase/ssr";
export async function createClient(){
 const jar=await cookies(), url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(!url||!key) throw new Error("Supabase environment variables are missing.");
 return createServerClient(url,key,{cookies:{getAll(){return jar.getAll();},setAll(items){try{items.forEach(({name,value,options})=>jar.set(name,value,options));}catch{}}}});
}
