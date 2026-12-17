import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';
import {site} from '../lib/site';
export const metadata: Metadata = {title: 'Unbreakabull Rescue Allies', description:'Find a friend. Change a life.'};
export default function Layout({children}:{children:React.ReactNode}) {return <html lang="en"><body><a className="skip" href="#main">Skip to content</a><header><nav aria-label="Main navigation"><Link className="brand" href="/">♡ Unbreakabull <small>RESCUE ALLIES</small></Link><div className="navlinks"><Link href="/">Home</Link><Link href="/adopt">Adopt</Link><Link className="button" href="/donate">Donate</Link></div></nav></header><main id="main">{children}</main><footer><strong>{site.name}</strong><p>Compassion. Second chances. Forever homes.</p><Link href="/#contact">Contact</Link> · <Link href="/adopt">Adopt</Link> · <Link href="/donate">Donate</Link></footer></body></html>}
