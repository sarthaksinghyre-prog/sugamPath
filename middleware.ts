import {NextResponse,type NextRequest} from "next/server";
import {createServerClient} from "@supabase/ssr";
export async function middleware(request:NextRequest){
 let response=NextResponse.next({request});
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
 if(!url||!key)return response;
 const supabase=createServerClient(url,key,{cookies:{getAll(){return request.cookies.getAll();},setAll(items){items.forEach(({name,value})=>request.cookies.set(name,value));response=NextResponse.next({request});items.forEach(({name,value,options})=>response.cookies.set(name,value,options));}}});
 const {data:{user}}=await supabase.auth.getUser(),path=request.nextUrl.pathname;
 const protectedPath=["/dashboard","/map","/routes","/report","/scanner","/admin"].some(p=>path===p||path.startsWith(p+"/"));
 if(protectedPath&&!user){const target=request.nextUrl.clone();target.pathname="/login";target.searchParams.set("next",path);return NextResponse.redirect(target);}
 if(path==="/admin"||path.startsWith("/admin/")){if(user){const {data:profile}=await supabase.from("profiles").select("role").eq("id",user.id).single();if(profile?.role!=="admin"){const target=request.nextUrl.clone();target.pathname="/dashboard";target.search="";return NextResponse.redirect(target);}}}
 return response;
}
export const config={matcher:["/((?!_next/static|_next/image|favicon.ico).*)"]};
