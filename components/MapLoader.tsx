"use client";
import dynamic from "next/dynamic";
import type {Report} from "@/lib/types";
const MapView=dynamic(()=>import("@/components/MapView"),{ssr:false,loading:()=> <p className="muted">Loading map…</p>});
export default function MapLoader({reports}:{reports:Report[]}){return <MapView reports={reports}/>}
