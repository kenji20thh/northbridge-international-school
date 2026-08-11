import Link from 'next/link'
import { PageShell } from '@/components/site-shell'

export function InteriorPage({ eyebrow, title, intro, children }: { eyebrow: string; title: string; intro?: string; children?: React.ReactNode }) {
  return <PageShell><main><section className="bg-primary py-20 text-white md:py-28"><div className="container-wide"><p className="eyebrow text-sage">{eyebrow}</p><h1 className="display mt-5 max-w-4xl font-serif text-white">{title}</h1>{intro && <p className="mt-7 max-w-2xl text-lg leading-8 text-white/70">{intro}</p>}</div></section>{children}</main></PageShell>
}
export function LinkCards({ items }: { items: { title: string; text: string; href: string }[] }) { return <div className="grid gap-4 md:grid-cols-2">{items.map(item=><Link href={item.href} key={item.href} className="card group p-7 transition-transform hover:-translate-y-1"><p className="eyebrow">Northbridge</p><h2 className="mt-4 text-2xl font-semibold">{item.title}</h2><p className="mt-3 leading-7 text-muted">{item.text}</p><span className="mt-6 inline-block text-sm font-bold">Explore →</span></Link>)}</div> }
export function StandardContent({ title, paragraphs }: { title: string; paragraphs: string[] }) { return <section className="section-pad"><div className="container-wide max-w-4xl"><h2 className="heading font-serif">{title}</h2><div className="mt-8 grid gap-5 text-lg leading-8 text-muted">{paragraphs.map(p=><p key={p}>{p}</p>)}</div></div></section> }
