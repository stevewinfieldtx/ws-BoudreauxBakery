'use client'

import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { ArrowRight, MapPin, Clock, Award, Menu, X, ChevronRight, Instagram, Facebook, Phone, Wheat, Timer, Star } from 'lucide-react'
import { useLang } from './context/LanguageContext'
import LanguageSwitcher from './components/LanguageSwitcher'

export default function Home() {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('pastries')

  const { scrollYProgress } = useScroll()
  const heroY = useTransform(scrollYProgress, [0, 0.5], [0, 200])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0])

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setIsMenuOpen(false)
  }

  const fadeUp = {
    initial: { opacity: 0, y: 50 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] }
  }

  const stagger = {
    animate: { transition: { staggerChildren: 0.12 } }
  }

  const menuItems = {
    pastries: [
      { name: 'Croissant', vars: 'Classic · Chocolate · Almond · Salted Egg · Apple' },
      { name: 'Chocolatine', vars: 'Pain au Chocolat — 27 layers, AOP butter' },
      { name: 'Cinnamon Roll', vars: 'Baked fresh each morning' },
      { name: 'Canelé', vars: "Bordeaux's most iconic pastry" },
      { name: 'Paris Brest', vars: 'Choux · Praline cream' },
      { name: 'Éclair', vars: 'Chocolate · Vanilla' },
      { name: 'Macaron', vars: 'Seasonal flavors' },
      { name: 'Almond Tart', vars: 'Almond · Chocolate · Seasonal Fruit' },
    ],
    breads: [
      { name: 'Baguette Sourdough', vars: 'Classic · Wholemeal · Dark Rye' },
      { name: 'Sandwich Bread', vars: 'Classic · Wholemeal · Dark Rye' },
      { name: 'Loaf Sourdough', vars: 'Wholemeal · Dark Rye Walnut · Raisin' },
      { name: 'Sesame Bagel', vars: 'Baked fresh daily' },
      { name: 'Burger Bun', vars: 'Classic · Vegan option' },
      { name: 'English Muffin', vars: 'Baked fresh daily' },
    ],
    cakes: [
      { name: 'Cheesecake', vars: 'Strawberry · Mango · Matcha · Vegan' },
      { name: 'Triple Chocolate', vars: 'Dark · Milk · White layers' },
      { name: 'Red Velvet', vars: 'Classic cream cheese frosting' },
      { name: 'Mousse Cake', vars: 'Strawberry · Mango · Passion · Matcha' },
      { name: 'Tiramisu', vars: 'Italian soul, French hands' },
      { name: 'Opéra', vars: 'Coffee · Almond · Dark chocolate' },
      { name: 'Tatin Tart', vars: 'Apple Pie · Classic Tatin' },
      { name: 'Celebration Cakes', vars: 'Custom orders — 24h advance' },
    ],
    savory: [
      { name: 'Breakfast Plate', vars: 'Daily morning service' },
      { name: 'Bagel Sandwiches', vars: 'Cheese · Salmon · Build your own' },
      { name: 'Quiche', vars: 'Salmon · Tuna · Chicken · Lorraine' },
      { name: 'Croque Monsieur', vars: 'Ham & Cheese Grilled' },
      { name: 'Baguette Sandwich', vars: 'Serrano Brie · Classic Ham Cheese' },
      { name: 'Savory Croissant', vars: "Chef's daily selection" },
    ],
  }

  return (
    <div className="min-h-screen bg-[#030303] text-[#F5F5F3] overflow-x-hidden">
      <div className="grain" />

      <style>{`
        @keyframes heroZoom { from { transform: scale(1.08); } to { transform: scale(1.0); } }
        @keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes scrollPulse { 0%,100% { opacity: 0.4; } 50% { opacity: 1; } }
        @keyframes ping-slow { 0%, 100% { transform: scale(1); opacity: 0.8; } 50% { transform: scale(1.6); opacity: 0; } }
        .pin-pulse { animation: ping-slow 2s ease-in-out infinite; }
      `}</style>

      {/* ── NAV ── */}
      <motion.nav
        className={`fixed w-full z-50 transition-all duration-700 ${
          scrolled ? 'bg-[#030303]/95 backdrop-blur-md py-4 border-b border-[#C9A962]/10' : 'bg-transparent py-7'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <motion.div className="flex flex-col cursor-pointer" onClick={() => scrollTo('hero')} whileHover={{ scale: 1.02 }}>
            <span className="text-2xl font-serif font-light tracking-[0.12em] text-[#F5F5F3]">Le Bordeaux</span>
            <span className="text-[9px] tracking-[0.45em] uppercase text-[#C9A962]/70 mt-1">Parisian Heritage · Vietnamese Heart</span>
          </motion.div>
          <div className="hidden lg:flex items-center gap-10 text-[11px] uppercase tracking-[0.25em] text-stone-400">
            {[
              [t.nav.story, 'story'],
              [t.nav.craft, 'craft'],
              [t.nav.menu, 'menu'],
              [t.nav.wholesale, 'wholesale'],
              [t.nav.visit, 'visit']
            ].map(([label, id]) => (
              <motion.button key={id} onClick={() => scrollTo(id)} className="hover:text-[#C9A962] transition-colors relative group" whileHover={{ y: -2 }}>
                {label}
                <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-[#C9A962] transition-all duration-300 group-hover:w-full" />
              </motion.button>
            ))}
            <motion.button onClick={() => scrollTo('wholesale')} className="px-7 py-3 bg-[#C9A962] text-[#030303] font-semibold tracking-widest hover:bg-[#F5F5F3] transition-colors text-[10px]" whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              {t.nav.order}
            </motion.button>
            <LanguageSwitcher />
          </div>
          <div className="flex lg:hidden items-center gap-4">
            <LanguageSwitcher />
            <button className="text-[#C9A962]" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* ── MOBILE MENU ── */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div className="fixed inset-0 z-40 bg-[#030303] flex flex-col justify-center items-center gap-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {[['Our Story', 'story'], ['The Craft', 'craft'], ['Menu', 'menu'], ['Wholesale', 'wholesale'], ['Find Us', 'visit']].map(([label, id], i) => (
              <motion.button key={id} onClick={() => scrollTo(id)} className="text-5xl font-serif italic text-[#F5F5F3] hover:text-[#C9A962] transition-colors" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
                {label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── HERO ── */}
      <section id="hero" className="relative h-screen flex items-end overflow-hidden">
        <motion.div className="absolute inset-0 z-0" style={{ y: heroY, opacity: heroOpacity }}>
          <div className="absolute inset-0 bg-gradient-to-r from-[#030303] via-[#030303]/50 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent z-10" />
          <img
            src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=85&w=2400"
            className="w-full h-full object-cover object-center"
            alt="Artisan French bread"
            style={{ animation: 'heroZoom 12s ease-out forwards' }}
          />
        </motion.div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 pb-24 pt-32 w-full">
          <motion.div className="max-w-4xl space-y-8" initial="initial" animate="animate" variants={stagger}>
            <motion.div className="inline-flex items-center gap-3 text-[#C9A962] uppercase tracking-[0.4em] text-[10px] font-semibold border border-[#C9A962]/30 px-5 py-2.5 rounded-full" variants={fadeUp}>
              <span className="w-1.5 h-1.5 bg-[#C9A962] rounded-full animate-pulse" />
              Da Nang's Original French Bakery · Est. 2014
            </motion.div>

            <motion.h1 className="text-6xl md:text-8xl lg:text-[110px] leading-[0.9] tracking-tight font-serif font-light" variants={fadeUp}>
              Parisian heritage.<br />
              <span className="italic text-[#C9A962]">Vietnamese heart.</span>
            </motion.h1>

            <motion.p className="text-xl text-stone-400 max-w-xl leading-relaxed font-light border-l-2 border-[#C9A962]/40 pl-5" variants={fadeUp}>
              Good bread takes time. Great bread takes obsession. Every croissant, every baguette, every canelé — made from scratch, every single day.
            </motion.p>

            <motion.div className="flex flex-col sm:flex-row gap-5 pt-4" variants={fadeUp}>
              <motion.button onClick={() => scrollTo('menu')} className="group bg-[#C9A962] text-[#030303] px-10 py-5 uppercase tracking-[0.2em] text-[11px] font-bold hover:bg-[#F5F5F3] transition-all flex items-center justify-center gap-3" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                Explore Our Menu <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </motion.button>
              <motion.button onClick={() => scrollTo('wholesale')} className="border border-[#C9A962]/40 text-[#C9A962] px-10 py-5 uppercase tracking-[0.2em] text-[11px] font-semibold hover:bg-[#C9A962]/10 transition-all" whileHover={{ scale: 1.02 }}>
                Wholesale Enquiries
              </motion.button>
            </motion.div>
          </motion.div>
        </div>

        <div className="absolute bottom-10 right-8 flex flex-col items-center gap-3 opacity-50 z-20">
          <span className="text-[9px] uppercase tracking-[0.4em] text-stone-500" style={{ writingMode: 'vertical-rl' }}>Scroll</span>
          <div className="w-px h-14 bg-gradient-to-b from-[#C9A962] to-transparent" style={{ animation: 'scrollPulse 2.2s infinite' }} />
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="bg-[#0a0a0a] border-y border-[#C9A962]/10 py-4 overflow-hidden">
        <div className="flex gap-12 whitespace-nowrap" style={{ animation: 'marquee 30s linear infinite' }}>
          {['Sourdough Baguette', 'Pain au Chocolat', 'Almond Croissant', 'Paris Brest', 'Canelé de Bordeaux', 'Opéra Cake', 'Croque Monsieur', 'Tiramisu', 'Wholesale Supply', 'Catering Da Nang',
            'Sourdough Baguette', 'Pain au Chocolat', 'Almond Croissant', 'Paris Brest', 'Canelé de Bordeaux', 'Opéra Cake', 'Croque Monsieur', 'Tiramisu', 'Wholesale Supply', 'Catering Da Nang'
          ].map((item, i) => (
            <span key={i} className="text-[11px] uppercase tracking-[0.3em] text-[#C9A962] flex-shrink-0 flex items-center gap-4">
              {item} <span className="text-[#C9A962]/30">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ── PHOTO STRIP ── */}
      <div className="grid grid-cols-3 h-[420px] gap-0.5 bg-[#030303]">
        {[
          { src: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?auto=format&fit=crop&q=85&w=900', label: 'Viennoiseries' },
          { src: 'https://images.unsplash.com/photo-1486887396153-fa416526c108?auto=format&fit=crop&q=85&w=700', label: 'Pâtisseries' },
          { src: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&q=85&w=700', label: 'Artisan Breads' },
        ].map(({ src, label }, i) => (
          <motion.div key={i} className="relative overflow-hidden group cursor-pointer" whileHover={{ scale: 1.01 }}>
            <img src={src} className="w-full h-full object-cover transition-transform duration-[900ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-110" alt={label} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute bottom-5 left-5 font-serif italic text-lg text-white/90 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500">{label}</span>
          </motion.div>
        ))}
      </div>

      {/* ── AUTHENTIC / CONVENIENT CHALLENGE ── */}
      <section className="py-24 bg-[#080808] border-y border-white/5">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="space-y-6"
          >
            <p className="text-[10px] uppercase tracking-[0.5em] text-[#C9A962]">A question worth asking</p>
            <h2 className="font-serif text-5xl md:text-7xl italic leading-tight">
              Do you want convenient —<br />
              <span className="not-italic text-stone-600">or do you want</span>{' '}
              <span className="text-[#C9A962]">an experience?</span>
            </h2>
            <p className="text-stone-400 text-xl font-light leading-relaxed max-w-3xl mx-auto">
              The big names are in the tourist strip. We're nearby — but not touristy. No crowds, no compromise. Just a little bit of Paris in the heart of Da Nang.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="inline-flex items-center gap-3 border border-[#C9A962]/30 px-8 py-4 text-[#C9A962]">
                <span className="text-2xl">🛵</span>
                <span className="font-serif italic text-lg">Well worth the Grab.</span>
              </div>
              <div className="inline-flex items-center gap-3 border border-white/10 px-8 py-4 text-stone-400 font-light">
                <Award size={18} className="text-[#C9A962]" />
                <span className="text-sm uppercase tracking-widest">Worth the journey — chosen by those who care about real craft</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── OUR STORY ── */}
      <section id="story" className="py-32 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
          <motion.div className="relative" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
            <div className="aspect-[4/5] overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&q=85&w=1200" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[2s] group-hover:scale-105" alt="Our bakers" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-transparent to-transparent opacity-50" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 grid grid-cols-2 bg-[#030303]/85 backdrop-blur-sm border-t border-[#C9A962]/20">
              {[{ n: '10+', l: 'Years in Da Nang' }, { n: '#1', l: 'French Wholesale Supplier' }, { n: '50+', l: 'Artisan Products' }, { n: '7', l: 'Days Fresh, No Exception' }].map(({ n, l }, i) => (
                <div key={i} className={`p-5 text-center ${i % 2 === 0 ? 'border-r border-[#C9A962]/15' : ''} ${i < 2 ? 'border-b border-[#C9A962]/15' : ''}`}>
                  <div className="font-serif text-3xl text-[#C9A962]">{n}</div>
                  <div className="text-[9px] uppercase tracking-[0.2em] text-stone-500 mt-1">{l}</div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div className="space-y-8" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
            <div>
              <span className="text-[#C9A962] text-[10px] uppercase tracking-[0.4em] font-semibold block mb-4">Our Story</span>
              <h2 className="text-5xl md:text-6xl font-serif font-light leading-[1.05]">
                A family recipe<br /><span className="italic text-[#C9A962]">for Da Nang.</span>
              </h2>
            </div>
            <p className="text-stone-400 text-lg leading-relaxed font-light">Born from a shared passion for boulangerie, Emi, Adrien and Guillaume opened Le Bordeaux in 2014 — bringing authentic French techniques and the finest ingredients to Vietnam's beloved coastal city.</p>
            <p className="text-stone-400 text-lg leading-relaxed font-light">We don't cut corners. We don't use pre-mixes. We ferment, proof, laminate and bake everything from scratch — just as it's done in the bakeries of Bordeaux.</p>
            <div className="space-y-5 pt-4 border-t border-white/10">
              {[
                { year: '2014', text: "Opened as Da Nang's first authentic French bakery" },
                { year: '2016', text: "Became the city's most trusted wholesale supplier" },
                { year: '2020', text: 'Expanded our product range to 50+ artisan items' },
                { year: '2024', text: 'Still the only French bakery wholesale supplier in Da Nang' },
              ].map(({ year, text }, i) => (
                <motion.div key={i} className="flex gap-6 group" initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <div className="font-serif text-2xl italic text-[#C9A962]/50 w-16 shrink-0 group-hover:text-[#C9A962] transition-colors">{year}</div>
                  <div className="text-stone-500 text-sm leading-relaxed pt-1">{text}</div>
                </motion.div>
              ))}
            </div>
            <div className="flex gap-6 pt-4 border-t border-white/10">
              {['Emi', 'Adrien', 'Guillaume'].map(name => (
                <span key={name} className="font-serif italic text-stone-400 text-lg">{name}</span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── CRAFT PARALLAX QUOTE ── */}
      <section id="craft" className="relative py-48 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1608198093002-ad4e005484ec?auto=format&fit=crop&q=85&w=1800')", filter: 'brightness(0.38) saturate(1.2)' }} />
        <div className="absolute inset-0 bg-gradient-to-b from-[#030303]/60 via-transparent to-[#030303]/60" />
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1 }}>
            <p className="font-serif italic text-5xl md:text-7xl leading-[1.15] text-[#F5F5F3]">
              "When Da Nang's finest restaurants<br />need real French bread,{' '}
              <span className="text-[#C9A962]">they call us —<br />not to visit, to order."</span>
            </p>
            <div className="mt-10 text-[10px] uppercase tracking-[0.4em] text-[#C9A962]">The Bakery That Other Bakeries Choose · Since 2014</div>
          </motion.div>
        </div>
      </section>

      {/* ── 3 PILLARS ── */}
      <section className="py-32 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="text-center max-w-3xl mx-auto mb-20" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[#C9A962] text-[10px] uppercase tracking-[0.4em] font-semibold block mb-4">Why We're Different</span>
            <h2 className="font-serif text-5xl md:text-6xl italic mb-4">Convenience is common.<br /><span className="not-italic text-stone-500 text-4xl">Craft is rare.</span></h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-0.5 bg-white/5 mb-16">
            {[
              {
                icon: Wheat,
                title: 'Authenticity',
                tagline: '100% French. No compromise.',
                desc: '100% French flour, imported AOP butter, traditional techniques passed down through generations of Parisian bakers.',
                detail: 'Direct from French mills'
              },
              {
                icon: Timer,
                title: 'Craftsmanship',
                tagline: 'Good bread takes time.',
                desc: '48-hour sourdough fermentation cycles, hand-folded lamination, zero additives or shortcuts. Time is our secret ingredient.',
                detail: '48h fermentation · Hand-folded lamination'
              },
              {
                icon: Star,
                title: 'Legacy',
                tagline: '20+ years of Parisian expertise.',
                desc: 'French-born owners with over 20 years of Paris bakery expertise. Every loaf, every pastry tells a story that started long before Da Nang.',
                detail: 'Parisian roots · Vietnamese heart'
              },
            ].map(({ icon: Icon, title, tagline, desc, detail }, i) => (
              <motion.div
                key={i}
                className="bg-[#080808] p-10 group hover:bg-[#C9A962]/5 transition-all duration-500 cursor-default"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ y: -8 }}
              >
                <Icon className="w-9 h-9 text-[#C9A962] mb-6 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="font-serif text-3xl italic mb-2">{title}</h3>
                <p className="text-[#C9A962]/70 text-sm uppercase tracking-widest mb-5">{tagline}</p>
                <p className="text-stone-400 leading-relaxed mb-8 text-sm">{desc}</p>
                <div className="pt-5 border-t border-white/8">
                  <span className="text-[10px] uppercase tracking-[0.3em] text-[#C9A962]/60">{detail}</span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Badge */}
          <motion.div
            className="flex justify-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-5 border border-[#C9A962]/35 px-10 py-5 bg-[#C9A962]/5">
              <Award className="text-[#C9A962] w-8 h-8 shrink-0" />
              <div>
                <div className="text-[9px] uppercase tracking-[0.4em] text-[#C9A962] mb-1">Our Promise</div>
                <div className="font-serif italic text-lg text-stone-200">"Worth the journey — chosen by those who care about real craft."</div>
              </div>
            </div>
          </motion.div>

          {/* Quote trio */}
          <div className="grid md:grid-cols-3 gap-0.5 mt-0.5 bg-white/5">
            {[
              '"We don\'t chase trends.\nWe chase perfect crust."',
              '"Good bread takes time.\nGreat bread takes obsession."',
              '"Be a follower or be authentic.\nWe chose our side in 2014."',
            ].map((q, i) => (
              <motion.div
                key={i}
                className="bg-[#080808] px-10 py-8 text-center"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="font-serif italic text-xl text-stone-300 leading-relaxed whitespace-pre-line">{q}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PAIN AU CHOCOLAT SPOTLIGHT ── */}
      <section className="py-0 bg-[#030303]">
        <div className="grid lg:grid-cols-2 min-h-[560px]">
          <div className="relative overflow-hidden group">
            <img
              src="https://images.unsplash.com/photo-1530610476181-d83430b64dcd?auto=format&fit=crop&q=85&w=1200"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[2s] group-hover:scale-105"
              style={{ minHeight: '560px' }}
              alt="Pain au Chocolat"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#030303]/80" />
          </div>
          <motion.div
            className="flex flex-col justify-center px-14 py-20"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <span className="text-[#C9A962] text-[10px] uppercase tracking-[0.4em] font-semibold mb-4">Signature Creation</span>
            <h2 className="font-serif text-5xl italic mb-8 leading-tight">Pain au<br />Chocolat</h2>
            <div className="space-y-4 mb-10">
              {[
                '27 layers of hand-laminated dough',
                'Made with French AOP butter — nothing less',
                'Baked at 220°C for perfect crackle',
                '64% dark chocolate heart',
              ].map((line, i) => (
                <motion.div
                  key={i}
                  className="flex items-center gap-4 text-stone-300"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="w-5 h-px bg-[#C9A962] shrink-0" />
                  <span className="text-sm leading-relaxed">{line}</span>
                </motion.div>
              ))}
            </div>
            <p className="font-serif italic text-2xl text-[#C9A962] leading-relaxed">
              "This is what we mean<br />when we say craft."
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── MENU ── */}
      <section id="menu" className="py-32 bg-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[#C9A962] text-[10px] uppercase tracking-[0.4em] font-semibold block mb-4">What We Bake</span>
            <h2 className="text-5xl md:text-7xl font-serif font-light italic">Fresh every morning.<br /><span className="not-italic text-stone-600 text-4xl md:text-5xl">No exceptions.</span></h2>
          </motion.div>
          <div className="flex gap-0 border-b border-white/10 mb-12">
            {Object.keys(menuItems).map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-4 text-[11px] uppercase tracking-[0.25em] relative transition-colors ${activeTab === tab ? 'text-[#F5F5F3]' : 'text-stone-600 hover:text-stone-400'}`}>
                {tab}
                {activeTab === tab && <motion.div layoutId="tabLine" className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C9A962]" />}
              </button>
            ))}
          </div>
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} className="grid grid-cols-2 md:grid-cols-4 gap-0.5 bg-white/5" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4 }}>
              {menuItems[activeTab].map(({ name, vars }, i) => (
                <motion.div key={name} className="bg-[#080808] p-7 group cursor-pointer hover:bg-[#C9A962]/8 transition-colors border border-transparent hover:border-[#C9A962]/20 relative overflow-hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}>
                  <div className="absolute top-0 right-2 font-serif text-[4.5rem] font-light text-white/[0.025] leading-none pointer-events-none select-none">{String(i + 1).padStart(2, '0')}</div>
                  <h4 className="font-serif text-xl italic mb-2 group-hover:text-[#C9A962] transition-colors">{name}</h4>
                  <p className="text-stone-600 text-xs leading-relaxed group-hover:text-stone-400 transition-colors">{vars}</p>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── PHOTO MOSAIC ── */}
      <div className="grid grid-cols-3 grid-rows-2 gap-0.5 bg-[#030303]" style={{ height: '600px' }}>
        <div className="row-span-2 relative overflow-hidden group cursor-pointer">
          <img src="https://images.unsplash.com/photo-1517433367423-c7e5b0f35086?auto=format&fit=crop&q=85&w=900&crop=center" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[2s] group-hover:scale-105" alt="Pastries" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <span className="absolute bottom-6 left-6 font-serif italic text-lg text-white/90 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500">Made with patience</span>
        </div>
        {[
          { src: 'https://images.unsplash.com/photo-1571115177098-24ec42ed204d?auto=format&fit=crop&q=85&w=700', label: 'Sourdough' },
          { src: 'https://images.unsplash.com/photo-1464305795204-6f5bbfc7fb81?auto=format&fit=crop&q=85&w=700', label: 'Morning ritual' },
          { src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&q=85&w=700', label: 'Celebration cakes' },
          { src: 'https://images.unsplash.com/photo-1551879400-111a9087cd86?auto=format&fit=crop&q=85&w=700', label: 'Éclairs' },
        ].map(({ src, label }, i) => (
          <div key={i} className="relative overflow-hidden group cursor-pointer">
            <img src={src} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-[1.5s] group-hover:scale-106" alt={label} />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="absolute bottom-4 left-4 font-serif italic text-base text-white/90 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-400">{label}</span>
          </div>
        ))}
      </div>

      {/* ── WHOLESALE ── */}
      <section id="wholesale" className="py-32 bg-[#030303] relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
          <span className="font-serif text-[18rem] font-light text-white/[0.015] tracking-tight">BAKERY</span>
        </div>
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center relative z-10">
          <motion.div className="space-y-8" initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
            <div>
              <span className="text-[#C9A962] text-[10px] uppercase tracking-[0.4em] font-semibold block mb-4">The Bakery's Bakery</span>
              <h2 className="text-5xl md:text-6xl font-serif font-light leading-[1.05]">
                We're the bakery<br />that other <span className="italic text-[#C9A962]">bakeries</span><br />choose.
              </h2>
            </div>
            <p className="text-stone-400 text-lg leading-relaxed font-light">When Da Nang's top hotels, restaurants and cafés want real French bread and pastries — they call us. Not to visit. To order.</p>
            <p className="text-stone-300 text-xl font-serif italic leading-relaxed border-l-2 border-[#C9A962]/40 pl-5">"If you've eaten a croissant in Da Nang, there's a good chance it came from our oven."</p>
            <div className="flex flex-wrap gap-3 pt-2">
              {['Hotels', 'Restaurants', 'Cafés', 'Events', 'Catering'].map(tag => (
                <span key={tag} className="border border-[#C9A962]/30 px-4 py-2 text-[11px] uppercase tracking-[0.15em] text-[#C9A962]/80">{tag}</span>
              ))}
            </div>
            <motion.button className="border border-[#C9A962]/50 text-[#C9A962] px-10 py-4 uppercase tracking-[0.2em] text-[11px] font-semibold hover:bg-[#C9A962] hover:text-[#030303] transition-all" whileHover={{ scale: 1.02 }}>
              Request Wholesale Catalog
            </motion.button>
          </motion.div>
          <motion.div className="space-y-0.5" initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
            {[
              { n: '01', h: 'Daily Fresh Delivery', p: '24-hour advance orders fulfilled fresh to your door across Da Nang' },
              { n: '02', h: 'Full Product Catalog', p: 'Breads, pastries, cakes, sandwiches — the complete French bakery range' },
              { n: '03', h: 'Custom & Special Orders', p: 'Bespoke celebration cakes, branded catering and event production' },
              { n: '04', h: 'Trusted Since 2014', p: "Over a decade supplying Da Nang's hospitality industry" },
            ].map(({ n, h, p }) => (
              <motion.div key={n} className="flex items-start gap-6 p-7 bg-white/[0.02] border border-transparent hover:border-[#C9A962]/25 hover:bg-[#C9A962]/5 transition-all cursor-default" whileHover={{ x: 6 }}>
                <span className="font-serif text-2xl italic text-[#C9A962]/40 w-10 shrink-0">{n}</span>
                <div>
                  <h4 className="font-serif text-lg mb-1.5">{h}</h4>
                  <p className="text-stone-500 text-sm leading-relaxed">{p}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── SECOND PARALLAX ── */}
      <section className="relative py-40 overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center bg-fixed" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1568254183919-78a4f43a2877?auto=format&fit=crop&q=85&w=1800')", filter: 'brightness(0.35) saturate(1.1)' }} />
        <div className="relative z-10 text-center px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-serif italic text-5xl md:text-7xl text-[#F5F5F3] leading-[1.2]">
              Open every morning.<br /><span className="text-[#C9A962]">Fresh every time.</span>
            </p>
            <div className="mt-8 text-[10px] uppercase tracking-[0.4em] text-[#C9A962]/70">7 days a week · Da Nang, Vietnam</div>
          </motion.div>
        </div>
      </section>

      {/* ── FIND US + MAP ── */}
      <section id="visit" className="py-32 bg-[#050505]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div className="mb-16" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <span className="text-[#C9A962] text-[10px] uppercase tracking-[0.4em] font-semibold block mb-4">Find Us</span>
            <h2 className="text-5xl md:text-6xl font-serif font-light">
              Always open.<br /><span className="italic text-[#C9A962]">Always fresh.</span>
            </h2>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-0.5 bg-white/5">

            {/* Info cards */}
            <div className="grid grid-cols-1 gap-0.5 bg-white/5">
              <motion.div
                className="bg-[#050505] p-12 relative group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ backgroundColor: 'rgba(201,169,98,0.04)' }}
              >
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#C9A962] to-[#9B3A1A] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <div className="font-serif text-5xl text-white/[0.04] leading-none mb-4">01</div>
                <h3 className="font-serif text-2xl mb-3">Mỹ Đa Đông</h3>
                <p className="text-stone-500 text-sm leading-relaxed mb-5">
                  18 Mỹ Đa Đông 12<br />
                  Bắc Mỹ An, Ngũ Hành Sơn<br />
                  Đà Nẵng, Vietnam
                </p>
                <div className="flex items-center gap-2 text-[#C9A962] text-xs mb-3">
                  <Clock size={13} /> 7:00 AM – 9:30 PM, 7 days a week
                </div>
                <div className="flex items-center gap-2 text-stone-500 text-xs">
                  <MapPin size={13} /> ~3km from Mỹ Khê Beach · Well worth the Grab 🛵
                </div>
              </motion.div>

              <motion.div
                className="bg-[#050505] p-12 relative group"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                whileHover={{ backgroundColor: 'rgba(201,169,98,0.04)' }}
              >
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#C9A962] to-[#9B3A1A] scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                <div className="font-serif text-5xl text-white/[0.04] leading-none mb-4">02</div>
                <h3 className="font-serif text-2xl mb-3">Wholesale & Orders</h3>
                <p className="text-stone-500 text-sm leading-relaxed mb-5">
                  Order via Zalo or Facebook Messenger<br />
                  24-hour fulfillment across Da Nang<br />
                  Hotels, restaurants & cafés welcome
                </p>
                <div className="flex items-center gap-2 text-[#C9A962] text-xs">
                  <Clock size={13} /> Order anytime — delivered fresh daily
                </div>
              </motion.div>
            </div>

            {/* MAP */}
            <motion.div
              className="bg-[#050505] relative overflow-hidden"
              style={{ minHeight: '480px' }}
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              {/* Embedded Google Map */}
              <iframe
                title="Le Bordeaux location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3834.6!2d108.2468842!3d16.0455459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31421832264a3287%3A0xd8aced8eae39b08e!2sLe%20Bordeaux!5e0!3m2!1sen!2s!4v1709999999999!5m2!1sen!2s"
                className="absolute inset-0 w-full h-full border-0 grayscale contrast-125 opacity-80"
                style={{ filter: 'invert(90%) hue-rotate(180deg) grayscale(20%) contrast(1.1) brightness(0.85)' }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />

              {/* Overlay info pin */}
              <div className="absolute inset-0 pointer-events-none">
                {/* Dark vignette edges */}
                <div className="absolute inset-0 shadow-[inset_0_0_60px_rgba(3,3,3,0.7)]" />

                {/* Bottom info bar */}
                <div className="absolute bottom-0 left-0 right-0 bg-[#030303]/90 backdrop-blur-sm border-t border-[#C9A962]/20 px-8 py-5 pointer-events-auto">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-serif italic text-[#C9A962] text-lg mb-1">Le Bordeaux Bakery</div>
                      <div className="text-stone-500 text-xs">18 Mỹ Đa Đông 12 · Ngũ Hành Sơn · Đà Nẵng</div>
                    </div>
                    <a
                      href="https://maps.google.com/?q=Le+Bordeaux+Da+Nang"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 bg-[#C9A962] text-[#030303] px-5 py-3 text-[10px] uppercase tracking-widest font-bold hover:bg-[#F5F5F3] transition-colors pointer-events-auto"
                    >
                      <MapPin size={12} /> Directions
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="relative py-40 overflow-hidden text-center">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=85&w=1800')", filter: 'brightness(0.28) saturate(1.1)' }} />
        <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at center, rgba(201,169,98,0.07) 0%, rgba(3,3,3,0.5) 70%)' }} />
        <div className="relative z-10 max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
            <h2 className="font-serif font-light text-6xl md:text-8xl leading-[1] mb-6">
              Come in.<br /><span className="italic text-[#C9A962]">Taste France.</span>
            </h2>
            <p className="text-stone-400 text-lg font-light leading-relaxed mb-10 max-w-lg mx-auto">
              Walk through our doors any morning. A little bit of Paris in the heart of Da Nang — well worth the Grab.
            </p>
            <div className="flex justify-center gap-4 mb-10">
              {[
                { icon: Facebook, label: 'Facebook', href: 'https://www.facebook.com/Lebordeauxdanang' },
                { icon: Instagram, label: 'Instagram', href: 'https://www.instagram.com/le_bordeaux_danang' },
              ].map(({ icon: Icon, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-2 border border-white/15 px-5 py-3 text-[11px] uppercase tracking-[0.2em] text-stone-400 hover:text-[#C9A962] hover:border-[#C9A962]/50 transition-colors">
                  <Icon size={14} /> {label}
                </a>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row justify-center gap-4 mb-4">
              {/* Grab deep link — pre-fills Le Bordeaux as destination */}
              <motion.a
                href="https://grab.com/vn/transport/?latlng=16.0295,108.2495&label=Le%20Bordeaux%20Bakery%2C%2018%20My%20Da%20Dong%2012%2C%20Da%20Nang"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-[#00B14F] text-white px-10 py-5 text-[12px] uppercase tracking-[0.2em] font-bold hover:bg-[#009943] transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <svg width="16" height="16" viewBox="0 0 36 36" fill="currentColor"><path d="M18 3C9.716 3 3 9.716 3 18s6.716 15 15 15 15-6.716 15-15S26.284 3 18 3zm0 4a11 11 0 110 22A11 11 0 0118 7zm-3 6v10l8-5-8-5z"/></svg>
                Grab a Ride Here
              </motion.a>
              {/* Google Maps fallback — works for everyone */}
              <motion.a
                href="https://maps.google.com/?q=16.0295,108.2495&label=Le+Bordeaux+Bakery"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-3 border border-[#C9A962]/50 text-[#C9A962] px-10 py-5 text-[12px] uppercase tracking-[0.2em] font-semibold hover:bg-[#C9A962]/10 transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <MapPin size={15} /> Google Maps
              </motion.a>
            </div>
            <motion.a href="tel:+84902135210" className="inline-flex items-center gap-3 bg-[#C9A962] text-[#030303] px-12 py-5 text-[12px] uppercase tracking-[0.2em] font-bold hover:bg-[#F5F5F3] transition-colors" whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
              <Phone size={15} /> +84 902 135 210
            </motion.a>
            <p className="text-stone-600 text-xs mt-6 tracking-wider">Special orders require 24h advance notice · Wholesale enquiries via Zalo or Messenger</p>
          </motion.div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-10 bg-[#030303] border-t border-[#C9A962]/15">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-col items-start">
            <span className="font-serif text-lg font-light tracking-[0.12em] text-white/30">Le Bordeaux</span>
            <span className="text-[9px] uppercase tracking-[0.3em] text-[#C9A962]/30 mt-0.5">Parisian Heritage · Vietnamese Heart</span>
          </div>
          <span className="text-[10px] uppercase tracking-[0.2em] text-stone-700">{t.footer.copy}</span>
          <div className="flex flex-col items-end gap-3">
            <div className="flex gap-6">
              {t.footer.nav.map(([l, id]) => (
                <button key={id} onClick={() => scrollTo(id)} className="text-[10px] uppercase tracking-[0.2em] text-stone-700 hover:text-[#C9A962] transition-colors">{l}</button>
              ))}
            </div>
            {/* Temporary business case link — remove after partner meetings */}
            <a
              href="/whychange"
              className="text-[9px] uppercase tracking-[0.2em] text-[#C9A962]/40 hover:text-[#C9A962]/80 transition-colors border border-[#C9A962]/15 hover:border-[#C9A962]/40 px-3 py-1.5"
            >
              {t.footer.businessCase}
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
