import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Routes, Route, NavLink, Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, Search, ShoppingBag, Sun, Moon, Menu, X, ArrowUpRight, ArrowRight, Heart, Star, Plus, Minus, Trash2, CheckCircle2, Sprout, Truck, ShieldCheck, Instagram, Facebook, Mail, MapPin, Phone, ChevronRight } from "lucide-react";
import { products, recipes } from "./data";

const Store = createContext(null);
const useStore = () => useContext(Store);
const money = n => `$${n.toFixed(2)}`;

function App(){
  const [dark,setDark]=useState(()=>localStorage.getItem("verde-theme")==="dark");
  const [cart,setCart]=useState([]);
  const [wishlist,setWishlist]=useState([]);
  const [cartOpen,setCartOpen]=useState(false);
  const [mobileOpen,setMobileOpen]=useState(false);
  const [toast,setToast]=useState("");
  const location=useLocation();
  useEffect(()=>{document.documentElement.dataset.theme=dark?"dark":"light";localStorage.setItem("verde-theme",dark?"dark":"light")},[dark]);
  useEffect(()=>{setMobileOpen(false);window.scrollTo(0,0)},[location.pathname]);
  useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(""),2600);return()=>clearTimeout(t)},[toast]);
  const add=(p)=>{setCart(old=>{const found=old.find(x=>x.id===p.id);return found?old.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...old,{...p,qty:1}]});setToast(`${p.name} added to your bag`)};
  const qty=(id,delta)=>setCart(old=>old.map(x=>x.id===id?{...x,qty:x.qty+delta}:x).filter(x=>x.qty>0));
  const toggleWish=(p)=>setWishlist(old=>old.some(x=>x.id===p.id)?old.filter(x=>x.id!==p.id):[...old,p]);
  const total=cart.reduce((s,x)=>s+x.price*x.qty,0);
  const value={dark,setDark,cart,setCart,add,qty,total,wishlist,toggleWish,setCartOpen,setToast};
  return <Store.Provider value={value}>
    <div className="app-shell">
      <div className="announcement"><span>GOOD FOOD. GOOD MOOD.</span><span>Fresh picks, delivered with care <span className="announcement-dot">✳</span></span><span className="announcement-right">Your neighborhood market, reimagined.</span></div>
      <header className="header">
        <Link to="/" className="brand" aria-label="Verde home"><span className="brand-mark"><Leaf size={22}/></span><span className="brand-name">VERDÉ<span>FRESH MARKET</span></span></Link>
        <nav className="desktop-nav">
          <NavLink to="/" end>Home</NavLink><NavLink to="/shop">Shop</NavLink><NavLink to="/recipes">Recipes</NavLink><NavLink to="/about">Our story</NavLink><NavLink to="/contact">Contact</NavLink>
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-toggle" onClick={()=>setDark(!dark)} aria-label="Toggle dark mode">{dark?<Sun size={19}/>:<Moon size={19}/>}</button>
          <button className="bag-button" onClick={()=>setCartOpen(true)}><ShoppingBag size={18}/><span>Bag</span><b>{cart.reduce((s,x)=>s+x.qty,0)}</b></button>
          <button className="icon-button mobile-menu" onClick={()=>setMobileOpen(!mobileOpen)} aria-label="Open menu">{mobileOpen?<X/>:<Menu/>}</button>
        </div>
      </header>
      <AnimatePresence>{mobileOpen&&<motion.div className="mobile-nav" initial={{height:0,opacity:0}} animate={{height:"auto",opacity:1}} exit={{height:0,opacity:0}}>{[["Home","/"],["Shop","/shop"],["Recipes","/recipes"],["Our story","/about"],["Contact","/contact"]].map(([n,p])=><Link key={p} to={p}>{n}<ChevronRight size={17}/></Link>)}</motion.div>}</AnimatePresence>
      <AnimatePresence mode="wait"><motion.main key={location.pathname} initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-8}} transition={{duration:.28}}><Routes><Route path="/" element={<Home/>}/><Route path="/shop" element={<Shop/>}/><Route path="/recipes" element={<Recipes/>}/><Route path="/about" element={<About/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<NotFound/>}/></Routes></motion.main></AnimatePresence>
      <Footer/>
      <AnimatePresence>{cartOpen&&<CartDrawer onClose={()=>setCartOpen(false)}/>}</AnimatePresence>
      <AnimatePresence>{toast&&<motion.div className="toast" initial={{y:30,opacity:0}} animate={{y:0,opacity:1}} exit={{y:20,opacity:0}}><CheckCircle2 size={18}/>{toast}</motion.div>}</AnimatePresence>
    </div>
  </Store.Provider>
}

function Eyebrow({children}){return <div className="eyebrow"><span/> {children}</div>}
function SectionHeading({eyebrow,title,description,link,linkText="Explore all"}){return <div className="section-heading"><div><Eyebrow>{eyebrow}</Eyebrow><h2>{title}</h2>{description&&<p>{description}</p>}</div>{link&&<Link className="text-link" to={link}>{linkText}<ArrowUpRight size={17}/></Link>}</div>}

function Home(){
 const {add}=useStore();
 return <div>
  <section className="hero container">
   <div className="hero-copy"><Eyebrow>THE GOODNESS OF NATURE</Eyebrow><h1>Fresh choices.<br/><em>Brighter</em> days.</h1><p className="hero-description">A little more color in your basket. Discover farm-fresh produce, feel-good groceries and everyday goodness, all in one happy place.</p><div className="hero-buttons"><Link to="/shop" className="button button-dark">Shop fresh <ArrowUpRight size={17}/></Link><Link to="/about" className="button button-quiet">Get to know us <ArrowRight size={17}/></Link></div><div className="hero-proof"><div className="proof-avatars"><span>🥑</span><span>🍓</span><span>🥬</span></div><div><strong>Good food, good people.</strong><small>Loved by fresh-food fans everywhere.</small></div></div></div>
   <div className="hero-visual"><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1400&q=90" alt="Colorful fresh produce at a market"/><div className="hero-sticker"><span>✳</span><strong>FRESH<br/>IS A<br/>FEELING</strong></div><div className="hero-image-caption"><span>01 / 03</span><span>Picked with purpose</span></div></div>
  </section>
  <section className="benefit-strip container"><div><Sprout/><span><b>Fresh-first promise</b><small>Quality in every basket</small></span></div><div><Truck/><span><b>Convenient delivery</b><small>Right to your doorstep</small></span></div><div><ShieldCheck/><span><b>Carefully selected</b><small>Goodness you can trust</small></span></div></section>
  <section className="section container"><SectionHeading eyebrow="A MARKET FULL OF GOODNESS" title="Find your fresh." description="Everyday essentials and seasonal favorites, chosen to make eating well feel easy." link="/shop" linkText="Shop all products"/><div className="category-grid">{[{n:"Fruit & berries",c:"Sweet, bright and juicy",img:"photo-1619566636858-adf3ef46400b",tag:"01"},{n:"Vegetables",c:"The greener the better",img:"photo-1540420773420-3366772f4999",tag:"02"},{n:"Pantry & more",c:"Little things, big flavor",img:"photo-1604908176997-125f25cc6f3d",tag:"03"}].map(x=><Link to="/shop" className="category-card" key={x.n}><img src={`https://images.unsplash.com/${x.img}?w=900&q=85`} alt={x.n}/><div className="category-overlay"><span>{x.tag} / CATEGORY</span><h3>{x.n}</h3><p>{x.c}</p><span className="round-arrow"><ArrowUpRight size={19}/></span></div></Link>)}</div></section>
  <section className="featured-band"><div className="container"><SectionHeading eyebrow="THE MARKET'S FAVORITES" title="Good things, in season." description="A few customer favorites to brighten up your week." link="/shop"/><ProductGrid items={products.slice(0,4)}/></div></section>
  <section className="editorial container"><div className="editorial-image"><img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=1200&q=85" alt="Healthy colorful meal"/><span className="image-note">A FRESH TAKE ON EVERYDAY</span></div><div className="editorial-copy"><Eyebrow>MORE THAN A MARKET</Eyebrow><h2>Eat well.<br/><em>Feel wonderful.</em></h2><p>Good food should fit into real life. Find simple inspiration, easy recipes and thoughtful picks that make your next meal something to look forward to.</p><Link to="/recipes" className="button button-dark">Explore recipes <ArrowUpRight size={17}/></Link></div></section>
  <section className="newsletter container"><div><Eyebrow>A LITTLE FRESHNESS IN YOUR INBOX</Eyebrow><h2>Stay in the <em>good</em> loop.</h2><p>Seasonal finds, simple recipes and market news. No clutter, just the good stuff.</p></div><Newsletter/></section>
 </div>
}

function ProductGrid({items}){
 const {add,wishlist,toggleWish}=useStore();
 return <div className="product-grid">{items.map((p,i)=><motion.article className="product-card" key={p.id} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true,amount:.12}} transition={{delay:i*.05,duration:.35}}><div className="product-image"><img src={p.image} alt={p.name} loading="lazy"/>{p.tag&&<span className="product-tag">{p.tag}</span>}<button className={`wish-button ${wishlist.some(x=>x.id===p.id)?"active":""}`} onClick={()=>toggleWish(p)} aria-label="Add to wishlist"><Heart size={17} fill={wishlist.some(x=>x.id===p.id)?"currentColor":"none"}/></button><button className="quick-add" onClick={()=>add(p)}><Plus size={17}/><span>Add to bag</span></button></div><div className="product-info"><div><h3>{p.name}</h3><small>{p.unit}</small></div><strong>{money(p.price)}</strong></div><div className="product-rating"><Star size={12} fill="currentColor"/>{p.rating} <span>·</span> <span>{p.category}</span></div></motion.article>)}</div>
}

function Shop(){
 const [query,setQuery]=useState("");const [category,setCategory]=useState("All");const [sort,setSort]=useState("featured");
 const filtered=useMemo(()=>{let list=products.filter(p=>(category==="All"||p.category===category)&&p.name.toLowerCase().includes(query.toLowerCase()));if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);if(sort==="rating")list.sort((a,b)=>b.rating-a.rating);return list},[query,category,sort]);
 return <div className="container page-content"><div className="page-hero shop-hero"><div><Eyebrow>THE VERDÉ MARKET</Eyebrow><h1>Good food is<br/><em>right here.</em></h1><p>Explore our handpicked selection of fresh produce and everyday favorites.</p></div><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1100&q=85" alt="Fresh market produce"/></div><div className="shop-toolbar"><div><span className="result-count">{filtered.length} products</span><span className="toolbar-divider">/</span><span className="muted">A little goodness for every day</span></div><label className="sort-control">Sort by <select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="rating">Top rated</option></select></label></div><div className="shop-layout"><aside className="shop-sidebar"><h3>Categories</h3>{["All","Fruits","Vegetables","Dairy & alternatives","Bakery","Pantry"].map(c=><button className={category===c?"selected":""} key={c} onClick={()=>setCategory(c)}>{c}<ChevronRight size={15}/></button>)}<div className="sidebar-note"><Leaf/><b>Fresh is our thing.</b><p>Thoughtful picks for your everyday table.</p></div></aside><div className="shop-main"><div className="search-field"><Search size={18}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search fruit, vegetables, and more..."/>{query&&<button onClick={()=>setQuery("")}><X size={16}/></button>}</div>{filtered.length?<ProductGrid items={filtered}/>:<div className="empty-state"><Search size={28}/><h3>No products found</h3><p>Try another search or choose a different category.</p><button className="button button-dark" onClick={()=>{setQuery("");setCategory("All")}}>Clear filters</button></div>}</div></div></div>
}

function Recipes(){
 return <div className="container page-content"><div className="simple-page-hero"><Eyebrow>FROM OUR KITCHEN</Eyebrow><h1>Make room for<br/><em>something delicious.</em></h1><p>Easy, colorful ideas to help you make the most of fresh ingredients.</p></div><div className="recipe-grid">{recipes.map((r,i)=><motion.article className="recipe-card" key={r.title} initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><div className="recipe-image"><img src={r.image} alt={r.title}/><span>{r.time}</span></div><div className="recipe-content"><div className="recipe-meta"><span>VERDÉ KITCHEN</span><span>{r.level}</span></div><h2>{r.title}</h2><p>{r.description}</p><Link to="/shop" className="text-link">Find ingredients <ArrowUpRight size={16}/></Link></div></motion.article>)}</div><div className="recipe-tip"><span>✳</span><div><b>A little kitchen note</b><p>Let fresh ingredients do the talking. Start with what's in season, keep it simple, and enjoy the process.</p></div></div></div>
}

function About(){
 return <div className="container page-content"><div className="about-hero"><div><Eyebrow>OUR STORY</Eyebrow><h1>A fresher way<br/>to <em>feel good.</em></h1><p>We believe the little choices we make every day can add up to something wonderful. That starts with good food.</p></div><img src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=85" alt="Fresh produce at the market"/></div><section className="about-values"><div><span>01</span><h2>Fresh comes first.</h2><p>We put freshness and quality at the heart of every choice, from colorful produce to everyday essentials.</p></div><div><span>02</span><h2>Good food for real life.</h2><p>Shopping for better food should feel simple, welcoming and easy to fit into your routine.</p></div><div><span>03</span><h2>Care in every detail.</h2><p>From the products we feature to the way we help you discover them, we want every visit to feel thoughtful.</p></div></section><div className="about-quote"><span>“</span><h2>Make everyday<br/><em>a little more nourishing.</em></h2><p>That's the VERDÉ way.</p></div></div>
}

function Contact(){
 const [sent,setSent]=useState(false);
 const submit=e=>{e.preventDefault();setSent(true)};
 return <div className="container page-content"><div className="simple-page-hero"><Eyebrow>WE'RE HERE TO HELP</Eyebrow><h1>Let's talk<br/><em>fresh.</em></h1><p>Questions, feedback or just want to say hello? We'd love to hear from you.</p></div><div className="contact-layout"><div className="contact-details"><div><Mail/><span><b>Email us</b><small>hello@verdefresh.example</small></span></div><div><Phone/><span><b>Call our market</b><small>+1 (555) 014-2026</small></span></div><div><MapPin/><span><b>Come say hello</b><small>Your neighborhood, your market.</small></span></div><div className="contact-note"><Leaf/><p>We aim to reply to every message within two business days.</p></div></div><form className="contact-form" onSubmit={submit}>{sent?<div className="success-message"><CheckCircle2 size={35}/><h2>Message received!</h2><p>Thanks for reaching out. This demo form has recorded your submission on this screen.</p><button type="button" className="button button-dark" onClick={()=>setSent(false)}>Send another message</button></div>:<><h2>Send us a note.</h2><p>Fill in the details below and we'll be in touch.</p><div className="form-row"><label>Your name<input required placeholder="Your name"/></label><label>Email address<input type="email" required placeholder="you@example.com"/></label></div><label>Subject<input required placeholder="How can we help?"/></label><label>Your message<textarea rows="5" required placeholder="Write your message here..."/></label><button className="button button-dark" type="submit">Send message <ArrowUpRight size={17}/></button></>}</form></div></div>
}

function Newsletter(){
 const [done,setDone]=useState(false);
 return done?<div className="newsletter-success"><CheckCircle2/> You're on the list. Stay fresh!</div>:<form className="newsletter-form" onSubmit={e=>{e.preventDefault();setDone(true)}}><input type="email" required placeholder="Your email address"/><button type="submit" aria-label="Subscribe"><ArrowUpRight/></button><small>By subscribing, you agree to receive VERDÉ updates.</small></form>
}

function CartDrawer({onClose}){
 const {cart,qty,total}=useStore();
 return <><motion.div className="drawer-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={onClose}/><motion.aside className="cart-drawer" initial={{x:"100%"}} animate={{x:0}} exit={{x:"100%"}} transition={{type:"spring",damping:28,stiffness:260}}><div className="drawer-head"><div><Eyebrow>YOUR MARKET BAG</Eyebrow><h2>Your basket <span>({cart.reduce((s,x)=>s+x.qty,0)})</span></h2></div><button className="icon-button" onClick={onClose}><X/></button></div>{cart.length?<><div className="cart-items">{cart.map(p=><div className="cart-item" key={p.id}><img src={p.image} alt={p.name}/><div className="cart-item-info"><b>{p.name}</b><small>{p.unit}</small><strong>{money(p.price)}</strong><div className="quantity"><button onClick={()=>qty(p.id,-1)}><Minus size={13}/></button><span>{p.qty}</span><button onClick={()=>qty(p.id,1)}><Plus size={13}/></button></div></div><button className="remove-item" onClick={()=>qty(p.id,-p.qty)} aria-label="Remove item"><Trash2 size={16}/></button></div>)}</div><div className="cart-summary"><div><span>Subtotal</span><b>{money(total)}</b></div><p>Delivery and taxes are calculated at checkout.</p><button className="button button-dark checkout-button" onClick={()=>alert("Thank you! Checkout is a demo and is not connected to payment processing.")}>Continue to checkout <ArrowUpRight size={17}/></button><small className="demo-note">Demo store · No payment will be taken</small></div></>:<div className="cart-empty"><div><ShoppingBag size={30}/></div><h3>Your bag is taking a break.</h3><p>Let's fill it with something fresh.</p><Link to="/shop" onClick={onClose} className="button button-dark">Explore the market <ArrowRight size={17}/></Link></div>}</motion.aside></>
}

function Footer(){
 return <footer className="footer"><div className="container"><div className="footer-main"><div className="footer-brand"><Link to="/" className="brand"><span className="brand-mark"><Leaf size={22}/></span><span className="brand-name">VERDÉ<span>FRESH MARKET</span></span></Link><p>Good food. Good mood.<br/>A fresher little corner of the internet.</p><div className="socials"><a href="https://instagram.com" aria-label="Instagram"><Instagram/></a><a href="https://facebook.com" aria-label="Facebook"><Facebook/></a></div></div><div className="footer-links"><b>Explore</b><Link to="/shop">Shop all</Link><Link to="/recipes">Recipes</Link><Link to="/about">Our story</Link><Link to="/contact">Contact</Link></div><div className="footer-links"><b>Good to know</b><a href="#top">Freshness promise</a><a href="#top">Delivery information</a><a href="#top">FAQs</a><a href="#top">Privacy policy</a></div><div className="footer-signoff"><span>✳</span><h3>Choose fresh.<br/><em>Choose happy.</em></h3></div></div><div className="footer-bottom"><span>© 2026 VERDÉ Fresh Market. Demo project.</span><span>Made with care & a little green.</span></div></div></footer>
}
function NotFound(){return <div className="container not-found"><Eyebrow>OOPS, WRONG AISLE</Eyebrow><h1>We couldn't<br/><em>find that page.</em></h1><Link to="/" className="button button-dark">Back to home <ArrowRight/></Link></div>}
export default App;