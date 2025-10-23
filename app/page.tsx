'use client';

import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Globe2,
  Mail,
  Menu,
  MessageSquare,
  MousePointerClick,
  PenTool,
  Phone,
  PieChart,
  Rocket,
  Search,
  Star,
  Target,
  X,
  Zap
} from 'lucide-react';

export default function MarketingAgencyPage() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}
      >
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 text-white p-2 rounded-xl">
              <Rocket size={24} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">
              NexGen<span className="text-indigo-600">Marketing</span>
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8 font-medium text-slate-600">
            <a href="#services" className="hover:text-indigo-600 transition-colors">Services</a>
            <a href="#about" className="hover:text-indigo-600 transition-colors">À propos</a>
            <a href="#testimonials" className="hover:text-indigo-600 transition-colors">Témoignages</a>
            <a href="#contact"
               className="px-6 py-2.5 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">
              Audit Gratuit
            </a>
          </div>

          <button className="md:hidden p-2 text-slate-600" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-lg py-8 px-6 flex flex-col gap-6">
            <a href="#services" onClick={toggleMobileMenu} className="text-lg font-medium text-slate-700">Services</a>
            <a href="#about" onClick={toggleMobileMenu} className="text-lg font-medium text-slate-700">À propos</a>
            <a href="#testimonials" onClick={toggleMobileMenu}
               className="text-lg font-medium text-slate-700">Témoignages</a>
            <a href="#contact" onClick={toggleMobileMenu}
               className="text-lg font-medium bg-indigo-600 text-white py-3 px-6 rounded-xl text-center">
              Audit Gratuit
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <header className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-indigo-100/40 rounded-full blur-3xl -z-10" />
        <div
          className="absolute top-20 right-0 w-[500px] h-[500px] bg-purple-100/30 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full font-medium text-sm">
              <span className="flex h-2 w-2 rounded-full bg-indigo-600 animate-pulse"></span>
              Agence Webmarketing Nouvelle Génération
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
              Propulsez votre <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
                croissance digitale.
              </span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-lg">
              Nous transformons le trafic en revenus grâce à des stratégies data-driven, un design élégant et une
              exécution sans faille.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact"
                 className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 text-white rounded-full font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 hover:-translate-y-1">
                Démarrer votre projet
                <ArrowRight size={20} />
              </a>
              <a href="#services"
                 className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-slate-700 border-2 border-slate-200 rounded-full font-semibold hover:border-indigo-600 hover:text-indigo-600 transition-all">
                Nos expertises
              </a>
            </div>
            <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i}
                       className="w-10 h-10 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center overflow-hidden">
                     <div className="bg-gradient-to-br from-slate-300 to-slate-400 w-full h-full" />
                  </div>
                ))}
              </div>
              <div>
                <div className="flex text-yellow-400">
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                  <Star size={16} fill="currentColor" />
                </div>
                <span>+500 clients satisfaits</span>
              </div>
            </div>
          </div>
          <div className="relative hidden md:block">
            <div className="relative z-10 bg-white p-6 rounded-3xl shadow-2xl border border-slate-100 rotate-3 hover:rotate-0 transition-all duration-500">
               <div className="aspect-[4/3] bg-slate-100 rounded-2xl overflow-hidden relative">
                   <div className="absolute inset-0 flex flex-col p-6">
                       <div className="flex justify-between items-center mb-8">
                           <div className="h-8 w-32 bg-slate-200 rounded-lg animate-pulse"/>
                           <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                               <BarChart3 size={20}/>
                           </div>
                       </div>
                       <div className="flex gap-4 items-end h-48">
                           <div className="flex-1 bg-indigo-200 rounded-t-lg h-[40%] animate-pulse"/>
                           <div className="flex-1 bg-indigo-300 rounded-t-lg h-[60%] animate-pulse"/>
                           <div className="flex-1 bg-indigo-400 rounded-t-lg h-[30%] animate-pulse"/>
                           <div className="flex-1 bg-indigo-500 rounded-t-lg h-[80%] animate-pulse"/>
                           <div className="flex-1 bg-indigo-600 rounded-t-lg h-[100%] animate-pulse"/>
                       </div>
                       <div className="mt-6 flex justify-between">
                           <div className="h-4 w-24 bg-slate-200 rounded animate-pulse"/>
                           <div className="h-4 w-16 bg-green-100 text-green-600 px-2 rounded-full text-xs font-bold flex items-center">+127%</div>
                       </div>
                   </div>
               </div>
            </div>
             <div className="absolute top-1/2 -right-12 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-4 animate-bounce">
                 <div className="bg-green-100 p-3 rounded-full text-green-600">
                     <MousePointerClick size={24} />
                 </div>
                 <div>
                     <p className="text-sm text-slate-500 font-medium">Conversion Rate</p>
                     <p className="text-2xl font-bold text-slate-900">+8.4%</p>
                 </div>
             </div>
          </div>
        </div>
      </header>

      {/* Logo Cloud */}
      <section className="py-12 bg-white border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-slate-500 font-medium mb-8">Ils nous font confiance pour leur croissance</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8 opacity-50 grayscale hover:grayscale-0 transition-all">
            {['Stripe', 'Spotify', 'Slack', 'Notion', 'Figma'].map((brand) => (
              <div key={brand} className="flex items-center justify-center h-12 bg-slate-100 rounded-lg font-bold text-slate-400 text-xl">
                  {brand}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-bold mb-6">Nos Expertises Stratégiques</h2>
            <p className="text-xl text-slate-600">Une approche 360° pour couvrir tous vos besoins digitaux et maximiser votre retour sur investissement.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="group bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 hover:-translate-y-2">
                <div className={`w-14 h-14 ${service.color} rounded-2xl flex items-center justify-center text-white mb-8 group-hover:scale-110 transition-transform`}>
                  {service.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-slate-700 font-medium">
                      <CheckCircle2 size={18} className="text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="inline-flex items-center gap-2 text-indigo-600 font-semibold group-hover:gap-4 transition-all">
                  En savoir plus <ArrowRight size={18} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Us / Features Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 space-y-24">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="order-2 md:order-1">
              <div className="bg-indigo-100 p-12 rounded-[3rem] rotate-3">
                  <div className="bg-white rounded-2xl p-6 shadow-lg -rotate-3">
                      <div className="flex items-center gap-4 mb-6">
                          <div className="bg-red-100 p-3 rounded-full text-red-600">
                              <Target size={24}/>
                          </div>
                          <div className="font-bold text-lg">Ciblage Précis</div>
                      </div>
                      <div className="space-y-4">
                          <div className="h-4 bg-slate-100 rounded w-3/4"/>
                          <div className="h-4 bg-slate-100 rounded w-full"/>
                          <div className="h-4 bg-slate-100 rounded w-5/6"/>
                      </div>
                      <div className="mt-8 flex gap-2">
                          <span className="px-3 py-1 bg-indigo-50 text-indigo-600 rounded-full text-xs font-medium">SEO</span>
                          <span className="px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-xs font-medium">Ads</span>
                          <span className="px-3 py-1 bg-orange-50 text-orange-600 rounded-full text-xs font-medium">Conversion</span>
                      </div>
                  </div>
              </div>
            </div>
            <div className="order-1 md:order-2 space-y-6">
              <div className="w-12 h-12 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mb-6">
                <PieChart size={24} />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold">Stratégies pilotées par la donnée</h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Fini les intuitions. Nous analysons des milliers de points de données pour comprendre exactement où se trouvent vos clients et comment les convertir au meilleur coût.
              </p>
              <div className="grid grid-cols-2 gap-6 pt-4">
                  <div>
                      <div className="text-3xl font-extrabold text-indigo-600">x3.5</div>
                      <div className="text-sm text-slate-500 font-medium">ROI Moyen</div>
                  </div>
                  <div>
                      <div className="text-3xl font-extrabold text-indigo-600">-40%</div>
                      <div className="text-sm text-slate-500 font-medium">Coût d'acquisition</div>
                  </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
              <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-2xl flex items-center justify-center mb-6">
                <Zap size={24} />
              </div>
              <h3 className="text-3xl md:text-4xl font-bold">Exécution rapide et agile</h3>
              <p className="text-lg text-slate-600 leading-relaxed">
                Le digital évolue vite, nous aussi. Notre méthodologie agile nous permet de lancer vos campagnes en un temps record et d'itérer continuellement pour maximiser les performances.
              </p>
              <ul className="space-y-4 pt-4">
                <li className="flex items-center gap-3 text-slate-700 font-medium text-lg">
                  <CheckCircle2 className="text-purple-600" /> Lancement en moins de 2 semaines
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium text-lg">
                  <CheckCircle2 className="text-purple-600" /> Rapports hebdomadaires détaillés
                </li>
                <li className="flex items-center gap-3 text-slate-700 font-medium text-lg">
                  <CheckCircle2 className="text-purple-600" /> Équipe dédiée accessible
                </li>
              </ul>
            </div>
             <div className="bg-purple-50 p-12 rounded-[3rem] -rotate-3">
                 <div className="bg-white/80 backdrop-blur p-8 rounded-2xl shadow-sm rotate-3 border border-purple-100">
                     <div className="flex justify-between mb-8">
                         <div className="font-bold text-slate-900">Sprint Actuel</div>
                         <div className="text-purple-600 font-medium">J-2</div>
                     </div>
                     <div className="space-y-4">
                         <div className="flex items-center gap-4">
                             <CheckCircle2 className="text-green-500" size={20}/>
                             <span className="line-through text-slate-400">Audit initial</span>
                         </div>
                         <div className="flex items-center gap-4">
                             <CheckCircle2 className="text-green-500" size={20}/>
                             <span className="line-through text-slate-400">Configuration Analytics</span>
                         </div>
                         <div className="flex items-center gap-4">
                             <div className="w-5 h-5 rounded-full border-2 border-purple-600 flex items-center justify-center">
                                 <div className="w-2 h-2 bg-purple-600 rounded-full"/>
                             </div>
                             <span className="font-medium text-slate-900">Lancement Campagnes</span>
                         </div>
                          <div className="flex items-center gap-4">
                             <div className="w-5 h-5 rounded-full border-2 border-slate-300"/>
                             <span className="text-slate-500">Première Optimisation</span>
                         </div>
                     </div>
                 </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-6">Ce que disent nos partenaires</h2>
            <p className="text-lg text-slate-300">La satisfaction de nos clients est notre meilleure carte de visite.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-800/50 p-8 rounded-3xl border border-slate-700 relative">
                <div className="text-indigo-400 mb-6">
                  <MessageSquare size={40} />
                </div>
                <p className="text-lg leading-relaxed text-slate-200 italic mb-8">
                  "Depuis que nous travaillons avec NexGen, notre trafic qualifié a doublé et notre coût par lead a baissé de 35%. Une équipe pro et réactive !"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-600 rounded-full overflow-hidden">
                      <div className="bg-gradient-to-tr from-indigo-500 to-purple-500 w-full h-full" />
                  </div>
                  <div>
                    <div className="font-bold">Sophie Martin</div>
                    <div className="text-sm text-slate-400">CMO, TechStart</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA / Contact Section */}
      <section id="contact" className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
         <div className="absolute inset-0 pointer-events-none">
             <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-100 rounded-full blur-3xl opacity-70"/>
             <div className="absolute top-0 right-0 w-96 h-96 bg-purple-100 rounded-full blur-3xl opacity-70"/>
         </div>

        <div className="max-w-7xl mx-auto px-6 relative">
          <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden grid md:grid-cols-5">
            <div className="md:col-span-2 bg-indigo-600 p-12 text-white flex flex-col justify-between">
              <div>
                <h2 className="text-4xl font-bold mb-6">Parlons de votre projet</h2>
                <p className="text-indigo-100 text-lg mb-12">
                  Demandez votre audit gratuit aujourd'hui. Nos experts analyseront votre présence actuelle et identifieront vos meilleures opportunités de croissance.
                </p>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <Phone className="text-indigo-300" />
                    <span className="font-medium">+33 1 23 45 67 89</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Mail className="text-indigo-300" />
                    <span className="font-medium">hello@nexgen.marketing</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Globe2 className="text-indigo-300" />
                    <span className="font-medium">Paris, France</span>
                  </div>
                </div>
              </div>
              <div className="mt-12 pt-8 border-t border-indigo-500/30">
                 <div className="flex items-center gap-2 text-indigo-200">
                     <Rocket size={20} />
                     <span className="font-medium">Réponse sous 24h garanties</span>
                 </div>
              </div>
            </div>
            <div className="md:col-span-3 p-8 md:p-16">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-3">Nom complet</label>
                    <input
                      type="text"
                      placeholder="Jean Dupont"
                      className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-0 focus:ring-2 focus:ring-indigo-600 transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-700 ml-3">Email professionnel</label>
                    <input
                      type="email"
                      placeholder="jean@entreprise.com"
                      className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-0 focus:ring-2 focus:ring-indigo-600 transition-all"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-3">Site web actuel (optionnel)</label>
                  <input
                    type="url"
                    placeholder="https://www.votre-site.com"
                    className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-0 focus:ring-2 focus:ring-indigo-600 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-3">Vos objectifs</label>
                  <select className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-0 focus:ring-2 focus:ring-indigo-600 transition-all text-slate-600 appearance-none">
                    <option>Sélectionnez un objectif...</option>
                    <option>Augmenter le trafic</option>
                    <option>Générer plus de leads</option>
                    <option>Améliorer l'image de marque</option>
                    <option>Refonte de site web</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700 ml-3">Message</label>
                  <textarea
                    placeholder="Dites-nous en plus sur vos besoins..."
                    rows={4}
                    className="w-full px-6 py-4 bg-slate-50 rounded-2xl border-0 focus:ring-2 focus:ring-indigo-600 transition-all resize-none"
                  ></textarea>
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 active:scale-[0.98]"
                >
                  Obtenir mon audit gratuit
                </button>
                <p className="text-center text-sm text-slate-500 mt-4">
                  C'est gratuit et sans engagement.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-indigo-600 text-white p-2 rounded-lg">
                <Rocket size={20} />
              </div>
              <span className="text-xl font-bold text-white">
                NexGen<span className="text-indigo-500">Marketing</span>
              </span>
            </div>
            <p className="text-slate-500 max-w-sm mb-8">
              Nous aidons les entreprises ambitieuses à atteindre leur plein potentiel numérique grâce à des stratégies innovantes et performantes.
            </p>
            <div className="flex gap-4">
              {[1, 2, 3].map(i => (
                  <div key={i} className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center hover:bg-indigo-600 hover:text-white transition-colors cursor-pointer">
                      <Globe2 size={18}/>
                  </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Services</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">SEO & Référencement</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Publicité Google/Meta</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Social Media</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Création de sites web</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-6">Entreprise</h4>
            <ul className="space-y-3">
              <li><a href="#" className="hover:text-indigo-400 transition-colors">À propos</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Carrières</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-indigo-400 transition-colors">Contact</a></li>
            </ul>

            </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-8 mt-12 border-t border-slate-900 text-sm text-slate-600 flex justify-between items-center">
          <p>© 2024 NexGen Marketing. Tous droits réservés.</p>
          <div className="flex gap-6">
            <a href="#">Mentions légales</a>
            <a href="#">Confidentialité</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Data for services
const services = [
  {
    title: "Référencement (SEO)",
    description: "Positionnez votre site en tête des résultats Google et attirez un trafic qualifié durable sans payer pour chaque clic.",
    icon: <Search size={28} />,
    color: "bg-blue-500",
    features: ["Audit technique complet", "Stratégie de contenu", "Netlinking de qualité"]
  },
  {
    title: "Publicité (SEA/Social)",
    description: "Des campagnes ultra-ciblées sur Google, Facebook, Instagram et LinkedIn pour générer des leads rapidement.",
    icon: <Target size={28} />,
    color: "bg-purple-500",
    features: ["Optimisation du ROI", "A/B Testing créatif", "Retargeting avancé"]
  },
  {
    title: "Design & Développement",
    description: "Des sites web modernes, rapides et conçus pour convertir vos visiteurs en clients fidèles.",
    icon: <PenTool size={28} />,
    color: "bg-pink-500",
    features: ["Design UX/UI sur mesure", "Mobile First", "Performance optimale"]
  }
];
