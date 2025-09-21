import React from 'react'
import { BrowserRouter, Routes, Route, Link, NavLink } from 'react-router-dom'

// Replace these with your live checkout/payment links
const PAYMENT_LINK_CLASSIC = "https://your-payment-link.example/press-on-classic";
const PAYMENT_LINK_DELUXE  = "https://your-payment-link.example/press-on-deluxe";
const PAYMENT_LINK_KIT     = "https://your-payment-link.example/application-kit";

const products = [
  {
    id: 'classic',
    name: 'Classic Press‑On Set',
    price: 18,
    description: 'Everyday wearable set. 24 tips, 10 sizes, glossy finish.',
    img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    link: PAYMENT_LINK_CLASSIC,
    badges: ['Best Starter', 'Glossy']
  },
  {
    id: 'deluxe',
    name: 'Deluxe Press‑On Set',
    price: 28,
    description: 'Salon look at home. 30 tips, premium adhesive tabs + glue.',
    img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=800&q=80',
    link: PAYMENT_LINK_DELUXE,
    badges: ['Premium', 'Most Popular']
  },
  {
    id: 'kit',
    name: 'Application & Care Kit',
    price: 9,
    description: 'Mini file, cuticle stick, prep pad, spare tabs, remover.',
    img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=800&q=80',
    link: PAYMENT_LINK_KIT,
    badges: ['Add‑on']
  }
]

function Container({ children }) {
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-semibold text-xl">PressOn by <span className="italic">YourBrand</span></Link>
          <nav className="hidden md:flex gap-6 text-sm">
            <NavLink className={({isActive})=>`hover:text-pink-600 ${isActive? 'text-pink-600 font-medium':''}`} to="/products">Products</NavLink>
            <NavLink className={({isActive})=>`hover:text-pink-600 ${isActive? 'text-pink-600 font-medium':''}`} to="/how-it-works">How it works</NavLink>
            <NavLink className={({isActive})=>`hover:text-pink-600 ${isActive? 'text-pink-600 font-medium':''}`} to="/faq">FAQ</NavLink>
            <NavLink className={({isActive})=>`hover:text-pink-600 ${isActive? 'text-pink-600 font-medium':''}`} to="/contact">Contact</NavLink>
            <NavLink className={({isActive})=>`hover:text-pink-600 ${isActive? 'text-pink-600 font-medium':''}`} to="/policies">Policies</NavLink>
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-8">{children}</main>
      <footer className="border-t mt-16">
        <div className="max-w-6xl mx-auto px-4 py-8 text-sm flex flex-col md:flex-row gap-2 md:gap-6 md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} YourBrand. All rights reserved.</p>
          <div className="flex gap-4">
            <Link className="hover:text-pink-600" to="/policies">Policies</Link>
            <a className="hover:text-pink-600" href="mailto:hello@yourbrand.com">hello@yourbrand.com</a>
            <a className="hover:text-pink-600" href="https://instagram.com/yourbrand" target="_blank" rel="noreferrer">Instagram</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

function Hero() {
  return (
    <section className="grid md:grid-cols-2 gap-8 items-center">
      <div>
        <h1 className="text-4xl md:text-5xl font-semibold leading-tight">Salon‑quality <span className="text-pink-600">Press‑On Nails</span> — in minutes.</h1>
        <p className="mt-4 text-neutral-600">Reusable sets designed for real life. Comfortable wear, quick application, and styles that shine.</p>
        <div className="mt-6 flex gap-3">
          <Link to="/products" className="px-5 py-3 rounded-2xl bg-pink-600 text-white shadow hover:opacity-90">Shop sets</Link>
          <Link to="/how-it-works" className="px-5 py-3 rounded-2xl border">How it works</Link>
        </div>
        <ul className="mt-6 text-sm text-neutral-600 grid grid-cols-2 gap-2">
          <li>✓ Local pickup & shipping</li>
          <li>✓ Secure checkout (Stripe/Square/PayPal)</li>
          <li>✓ 14‑day defect guarantee</li>
          <li>✓ Support via email/DM</li>
        </ul>
      </div>
      <div className="rounded-3xl overflow-hidden shadow-lg">
        <img src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=1200&q=80" alt="Press‑on nails"/>
      </div>
    </section>
  )
}

function Badge({ children }) {
  return <span className="text-xs px-2 py-1 rounded-full bg-pink-50 text-pink-700 border border-pink-200">{children}</span>
}

function ProductCard({ item }) {
  return (
    <div className="rounded-3xl border overflow-hidden hover:shadow-lg transition-shadow">
      <img className="w-full h-56 object-cover" src={item.img} alt={item.name}/>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-semibold text-lg">{item.name}</h3>
          <div className="font-medium">${item.price}</div>
        </div>
        <p className="mt-1 text-sm text-neutral-600">{item.description}</p>
        <div className="mt-3 flex gap-2 flex-wrap">{item.badges?.map((b,i)=><Badge key={i}>{b}</Badge>)}</div>
        <a href={item.link} target="_blank" rel="noreferrer" className="mt-4 inline-block w-full text-center px-4 py-2 rounded-2xl bg-pink-600 text-white hover:opacity-90">Buy now</a>
      </div>
    </div>
  )
}

function HomePage(){
  return (
    <Container>
      <Hero/>
      <section className="mt-12">
        <h2 className="text-2xl font-semibold">Best sellers</h2>
        <div className="mt-4 grid md:grid-cols-3 gap-6">
          {products.map(p => <ProductCard key={p.id} item={p}/>)}
        </div>
      </section>
    </Container>
  )
}

function ProductsPage(){
  return (
    <Container>
      <h1 className="text-3xl font-semibold">Products</h1>
      <p className="mt-2 text-neutral-600">Press‑on nail sets and care accessories. Tap a product to check out securely.</p>
      <div className="mt-6 grid md:grid-cols-3 gap-6">
        {products.map(p => <ProductCard key={p.id} item={p}/>)}
      </div>
    </Container>
  )
}

function HowItWorksPage(){
  return (
    <Container>
      <h1 className="text-3xl font-semibold">How it works</h1>
      <ol className="mt-6 space-y-4 list-decimal list-inside">
        <li><span className="font-medium">Prep:</span> Wash hands. Push back cuticles, lightly buff, wipe with alcohol pad.</li>
        <li><span className="font-medium">Size:</span> Match tips to each nail (file sides for a perfect fit).</li>
        <li><span className="font-medium">Apply:</span> Use adhesive tab for short wear (1–3 days) or glue for long wear (up to 1–2 weeks). Press 30–60s.</li>
        <li><span className="font-medium">Care:</span> Avoid water/steam for 2 hours. Oil around edges to maintain seal.</li>
        <li><span className="font-medium">Remove:</span> Soak in warm soapy water + a few drops of cuticle oil; lift gently with a wooden stick. Never force.</li>
      </ol>
      <div className="mt-8 p-4 rounded-2xl bg-amber-50 border text-sm">
        <p className="font-medium">Safety tips</p>
        <ul className="list-disc list-inside mt-1 text-amber-900">
          <li>Use glue sparingly; avoid contact with skin and eyes.</li>
          <li>Keep small parts and glue away from children.</li>
          <li>Patch test adhesives if you have sensitivities.</li>
        </ul>
      </div>
    </Container>
  )
}

function FAQPage(){
  return (
    <Container>
      <h1 className="text-3xl font-semibold">FAQ</h1>
      <div className="mt-6 space-y-6">
        <div>
          <h3 className="font-medium">How long do they last?</h3>
          <p className="text-neutral-700">With tabs: 1–3 days. With glue: up to 7–14 days depending on prep and lifestyle.</p>
        </div>
        <div>
          <h3 className="font-medium">Do you offer local pickup?</h3>
          <p className="text-neutral-700">Yes! Choose Local Pickup at checkout or contact us for same‑day options.</p>
        </div>
        <div>
          <h3 className="font-medium">Are sets reusable?</h3>
          <p className="text-neutral-700">Yes—remove carefully, clean off old adhesive, store in the tray.</p>
        </div>
      </div>
    </Container>
  )
}

function ContactPage(){
  return (
    <Container>
      <h1 className="text-3xl font-semibold">Contact</h1>
      <p className="mt-2 text-neutral-700">Questions or custom requests? Email <a className="text-pink-600 underline" href="mailto:hello@yourbrand.com">hello@yourbrand.com</a> or DM us on Instagram.</p>
      <form className="mt-6 max-w-lg grid gap-3" onSubmit={(e)=>{e.preventDefault(); alert('Thanks! Replace this with a form backend (e.g., Formspree) later.')}}>
        <input className="border rounded-xl px-4 py-3" placeholder="Your name" required/>
        <input className="border rounded-xl px-4 py-3" placeholder="Email" type="email" required/>
        <textarea className="border rounded-xl px-4 py-3" placeholder="How can we help?" rows={5} required/>
        <button className="px-5 py-3 rounded-2xl bg-pink-600 text-white w-fit">Send</button>
      </form>
      <p className="mt-3 text-sm text-neutral-600">(Set up a real form endpoint later—e.g., Formspree, Basin, or Netlify Forms.)</p>
    </Container>
  )
}

function PoliciesPage(){
  return (
    <Container>
      <h1 className="text-3xl font-semibold">Policies</h1>
      <div className="mt-4 space-y-4 text-sm text-neutral-700">
        <p><span className="font-medium">Returns:</span> Due to the nature of cosmetics, unopened sets may be returned within 14 days. Defects replaced/refunded within 14 days—email photos to support.</p>
        <p><span className="font-medium">Shipping/Pickup:</span> Orders ship in 1–3 business days. Local pickup by appointment.</p>
        <p><span className="font-medium">Privacy:</span> We only use your information to fulfill orders and support you.</p>
        <p className="italic">Reminder: align with local regulations and platform terms.</p>
      </div>
    </Container>
  )
}

export default function App(){
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage/>} />
        <Route path="/products" element={<ProductsPage/>} />
        <Route path="/how-it-works" element={<HowItWorksPage/>} />
        <Route path="/faq" element={<FAQPage/>} />
        <Route path="/contact" element={<ContactPage/>} />
        <Route path="/policies" element={<PoliciesPage/>} />
      </Routes>
    </BrowserRouter>
  )
}
