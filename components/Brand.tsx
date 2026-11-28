import Link from "next/link";
import {Accessibility} from "lucide-react";
export default function Brand(){return <Link href="/" className="brand"><span className="brand-mark"><Accessibility size={22}/></span><span>SugamPath<small>Accessible streets. Better cities.</small></span></Link>}
