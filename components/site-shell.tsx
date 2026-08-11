'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Menu, Search, X, ArrowUpRight } from 'lucide-react'

const links = [['About','/about'],['Academics','/academics'],['Admissions','/admissions'],['Campus','/campus'],['Community','/community'],['News','/news']]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  return <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur-md">
    <div className="container-wide flex h-[76px] items-center justify-between gap-5">
      <Link href="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">N</span>
        <span className="max-w-[150px] text-[11px] font-bold uppercase leading-[1.15] tracking-[.12em]">Northbridge<br/>International School</span>
      </Link>
      <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
        {links.slice(0,5).map(([label, href]) => <Link key={href} href={href} className="text-sm font-semibold text-primary/75 transition-colors hover:text-primary">{label}</Link>)}
      </nav>
      <div className="hidden items-center gap-3 lg:flex">
        <Link href="/search" aria-label="Search" className="rounded-full p-2 hover:bg-blue"><Search size={18}/></Link>
        <Link href="/contact" className="text-sm font-semibold">Contact</Link>
        <Link href="/admissions/apply" className="btn btn-primary">Apply now <ArrowUpRight size={15}/></Link>
      </div>
      <button className="rounded-full p-2 lg:hidden" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</button>
    </div>
    {open && <div className="border-t border-border bg-background px-5 pb-7 pt-4 lg:hidden"><nav className="flex flex-col gap-1" aria-label="Mobile navigation">{[['Home','/'], ...links].map(([label, href]) => <Link key={href} href={href} onClick={() => setOpen(false)} className="border-b border-border/70 py-4 text-lg font-semibold">{label}</Link>)}<Link href="/admissions/apply" onClick={() => setOpen(false)} className="btn btn-primary mt-5">Apply now <ArrowUpRight size={15}/></Link></nav></div>}
  </header>
}

export function SiteFooter() {
  return <footer className="bg-primary py-14 text-white"><div className="container-wide grid gap-10 md:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
    <div><div className="mb-4 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-full bg-sage text-primary font-bold">N</span><span className="text-xs font-bold uppercase tracking-[.12em]">Northbridge<br/>International School</span></div><p className="max-w-xs text-sm leading-6 text-white/65">A warm, ambitious international education for curious minds in Tangier, Morocco.</p></div>
    <div><p className="eyebrow mb-4 text-sage">Explore</p><div className="grid gap-3 text-sm text-white/75">{links.map(([label,href])=><Link key={href} href={href} className="hover:text-white">{label}</Link>)}</div></div>
    <div><p className="eyebrow mb-4 text-sage">Admissions</p><div className="grid gap-3 text-sm text-white/75"><Link href="/admissions/apply">Apply</Link><Link href="/admissions/visit">Book a visit</Link><Link href="/admissions/tuition">Tuition & fees</Link><Link href="/faq">FAQ</Link></div></div>
    <div><p className="eyebrow mb-4 text-sage">Stay connected</p><p className="mb-4 text-sm text-white/75">admissions@northbridge-school.ma<br/>+212 5XX XX XX XX</p><form className="flex gap-2"><input aria-label="Email for newsletter" type="email" placeholder="Your email" className="min-w-0 bg-white/10 text-white placeholder:text-white/45"/><button className="btn btn-light shrink-0 px-4">Join</button></form></div>
  </div><div className="container-wide mt-12 flex flex-col justify-between gap-3 border-t border-white/15 pt-5 text-xs text-white/45 sm:flex-row"><span>© 2026 Northbridge International School</span><span>Tangier, Morocco · Instagram · Facebook · LinkedIn</span></div></footer>
}

export function PageShell({ children }: { children: React.ReactNode }) { return <><SiteHeader/>{children}<SiteFooter/></> }
