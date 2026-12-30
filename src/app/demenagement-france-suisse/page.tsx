import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

// UI Components
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { VerifiedTestimonialsSection } from "@/components/testimonials-section";

// Icons
import { 
  CheckCircle2, 
  MapPin, 
  ShieldCheck, 
  Truck, 
  Users, 
  Globe, 
  Building2, 
  ArrowRight,
  ChevronRight,
  Route,
  Timer,
  Scale,
  Mountain,
  FileText,
  BadgeCheck,
  Gem
} from "lucide-react";


export const metadata: Metadata = {
  title: "Déménagement France–Suisse | Devis gratuit",
  description: "Déménagement France–Suisse, vers Genève, Lausanne ou Zurich. Préparez votre volume, vos accès et demandez un devis personnalisé.",
  alternates: {
    canonical: "https://demenagementduvexin.fr/demenagement-france-suisse",
  },
};

const SWISS_CITIES = [
  { name: "Genève", desc: "Expertise des quartiers diplomatiques et du centre-ville." },
  { name: "Lausanne", desc: "Gestion des accès en pente sur les rives du Léman." },
  { name: "Zurich", desc: "Logistique dédiée au premier centre financier suisse." },
  { name: "Bâle (Basel)", desc: "Liaisons rapides via l'axe rhénan." },
  { name: "Berne", desc: "Service premium pour la capitale fédérale." },
  { name: "Fribourg", desc: "Accompagnement pour les transferts vers les cantons bilingues." },
  { name: "Neuchâtel", desc: "Soin particulier pour le pôle horloger et tech." },
  { name: "Montreux", desc: "Déménagements de prestige sur la Riviera vaudoise." }
];

const WHY_US_ITEMS = [
  {
    icon: FileText,
    title: "Expertise Douanière",
    description: "Nous gérons l'intégralité de votre dossier de dédouanement (franchise de déménagement) selon les documents, le bureau de douane et les contrôles applicables."
  },
  {
    icon: Mountain,
    title: "Maîtrise du Relief",
    description: "Nos chauffeurs sont formés à la conduite en zone de montagne et nos véhicules sont équipés pour les accès suisses escarpés."
  },
  {
    icon: Gem,
    title: "Service Gants Blancs",
    description: "Un standard de qualité élevé, adapté aux résidences de standing de l'arc lémanique et des centres financiers."
  },
  {
    icon: ShieldCheck,
    title: "Garantie Ad Valorem",
    description: "Les conditions de protection et de couverture des biens sont détaillées dans le devis."
  }
];

const FAQS = [
  { 
    question: "Quelles sont les formalités pour déménager en Suisse ?", 
    answer: "La Suisse n'étant pas dans l'UE, vous devez justifier d'un transfert de domicile. Les documents requis incluent l'inventaire détaillé chiffré, le formulaire 18.44 pour la douane, votre contrat de bail ou de travail, et une copie de votre pièce d'identité. Nous vous fournissons un guide complet et gérons le dépôt du dossier." 
  },
  { 
    question: "Comment se déroule le passage à la douane ?", 
    answer: "Les formalités sont préparées avant le départ pour un passage par le bureau de douane adapté à l'itinéraire. Les délais restent soumis à la validation du dossier et aux éventuels contrôles."
  },
  { 
    question: "Proposez-vous le groupage vers la Suisse ?", 
    answer: "Oui, nous organisons régulièrement des tournées groupées vers Genève et Lausanne. C'est une solution très économique pour les volumes compris entre 5 et 15m³, permettant de partager les frais de route et de douane." 
  },
  { 
    question: "Combien de temps faut-il prévoir pour un Paris-Genève ?", 
    answer: "Le calendrier vers Genève ou Lausanne dépend du volume, des accès, du trajet et du passage en douane. Les créneaux prévisionnels sont détaillés dans le devis."
  }
];

const serviceStructuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Déménagement France–Suisse",
  serviceType: "Service de déménagement international",
  url: "https://demenagementduvexin.fr/demenagement-france-suisse",
  areaServed: [
    { "@type": "Country", name: "France" },
    { "@type": "Country", name: "Suisse" },
  ],
  provider: { "@type": "MovingCompany", name: "Déménagement du Vexin", url: "https://demenagementduvexin.fr/" },
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://demenagementduvexin.fr/" },
    { "@type": "ListItem", position: 2, name: "Déménagement international", item: "https://demenagementduvexin.fr/demenagement-international" },
    { "@type": "ListItem", position: 3, name: "France–Suisse", item: "https://demenagementduvexin.fr/demenagement-france-suisse" },
  ],
};

export default function SwitzerlandPage() {
  const faqStructuredData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(item => ({
      "@type": "Question",
      "name": item.question,
      "acceptedAnswer": { "@type": "Answer", "text": item.answer }
    }))
  };

  return (
    <main className="bg-slate-50 min-h-screen selection:bg-[#00ad9f]/20 selection:text-[#00ad9f]">
      <script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script id="international-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceStructuredData) }} />
      <script id="international-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[70vh] flex flex-col justify-center bg-[#0b0f19] text-white pt-32 lg:pt-40 pb-20 overflow-hidden">
        <Image 
          src="https://images.unsplash.com/photo-1527668752968-14dc70a27c95?q=80&w=1920"
          alt="Vue du lac Léman et du Jet d'Eau à Genève"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30 mix-blend-luminosity grayscale-[20%] scale-105 animate-in fade-in duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/80 to-transparent" />
        
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          
          <nav className="flex items-center text-[11px] font-black uppercase tracking-[0.2em] text-white/50 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <ChevronRight className="h-3 w-3 mx-3 opacity-50" />
            <Link href="/demenagement-international" className="hover:text-white transition-colors">International</Link>
            <ChevronRight className="h-3 w-3 mx-3 opacity-50" />
            <span className="text-[#00ad9f]">France - Suisse</span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-teal-300 mb-8 shadow-sm backdrop-blur-md">
              <Globe className="h-4 w-4" />
              Liaison Internationale France → Suisse
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              Votre déménagement <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ad9f] to-teal-200 text-shadow-sm">
                France–Suisse.
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-light">
              Mettez le cap vers la Confédération helvétique. De l'Île-de-France vers Genève, Lausanne ou Zurich, profitez d'une expertise douanière et logistique de haut standing.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <Button size="lg" className="rounded-full h-16 px-10 text-base font-bold bg-[#00ad9f] hover:bg-[#009286] text-white shadow-lg shadow-[#00ad9f]/20 transition-all hover:scale-105" asChild>
                <Link href="/demande-devis">
                  Obtenir mon devis Suisse <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* --- INTRO SECTION --- */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="space-y-8 relative z-10">
              <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Une logistique sans frontières <br/> <u className="decoration-[#00ad9f] decoration-4 underline-offset-4">pour votre installation</u>.
              </h2>
              <div className="space-y-5 text-lg text-slate-500 font-light leading-relaxed">
                <p>
                  S'installer en Suisse est un projet prestigieux qui demande une rigueur administrative et opérationnelle sans compromis. Contrairement aux destinations européennes classiques, l'entrée en Suisse impose le franchissement d'une frontière hors UE avec des règles douanières strictes pour vos effets personnels.
                </p>
                <p>
                  Chez <strong>Déménagement du Vexin</strong>, nous sommes des spécialistes de la liaison France-Suisse. Nous gérons pour vous l'intégralité du processus : de l'emballage aux standards internationaux à la gestion complète des documents de dédouanement, jusqu'à la livraison finale dans les cantons de Genève, Vaud, Zurich ou du Valais.
                </p>
              </div>
              
              <div className="pt-6 flex items-start gap-5">
                 <div className="h-16 w-16 rounded-2xl bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100">
                    <BadgeCheck className="h-8 w-8 text-[#00ad9f]" />
                 </div>
                 <div>
                   <h3 className="text-xl font-bold text-slate-900 mb-1">Dédouanement Maîtrisé</h3>
                   <p className="text-slate-500 font-light">Nous sécurisons votre passage en douane pour éviter toute taxe ou retard inutile.</p>
                 </div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute -inset-4 bg-slate-100 rounded-[3rem] rotate-3 transform-gpu -z-10 transition-transform duration-700 group-hover:-rotate-1" />
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                <Image
                  src="https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800"
                  alt="Déménagement haut de gamme vers la Suisse"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section id="why-us-switzerland" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
              L'excellence au service du 92
            </h2>
            <p className="text-lg text-slate-500 font-light">
              Une organisation rigoureuse pour une liaison France-Suisse parfaitement maîtrisée.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {WHY_US_ITEMS.map((item, index) => (
              <div key={index} className="bg-white border border-slate-100 p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group flex flex-col">
                <div className="h-16 w-16 rounded-2xl bg-slate-50 shadow-sm flex items-center justify-center mb-8 group-hover:bg-[#00ad9f] transition-colors duration-500">
                   <item.icon className="h-8 w-8 text-[#00ad9f] group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-sm text-slate-500 font-light leading-relaxed flex-grow">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CITIES GRID --- */}
      <section id="cities-switzerland" className="py-24 bg-slate-900 text-white rounded-[4rem] mx-4 md:mx-8 my-12 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#00ad9f]/10 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3 pointer-events-none" />
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mb-16 space-y-4">
            <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight">
              Nous couvrons <span className="text-[#00ad9f]">toute la Suisse.</span>
            </h2>
            <p className="text-lg text-slate-400 font-light leading-relaxed">
              De l'arc lémanique aux cantons alémaniques, nos équipes interviennent sur tout le territoire helvétique.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {SWISS_CITIES.map((city) => (
              <div 
                key={city.name} 
                className="group flex flex-col bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-[#00ad9f]/20 hover:border-[#00ad9f]/50 transition-all duration-300 backdrop-blur-sm"
              >
                <span className="font-bold text-slate-200 group-hover:text-white transition-colors mb-1">{city.name}</span>
                <span className="text-xs text-slate-500 group-hover:text-slate-300 transition-colors">{city.desc}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SERVICES RÉSUMÉ --- */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            <div className="order-2 lg:order-1 relative group">
              <div className="absolute inset-0 bg-[#00ad9f] transform -translate-x-4 translate-y-4 rounded-[2.5rem] opacity-10 -z-10 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                <Image
                  src="/images/services/demenagement-international.webp"
                  alt="Déménagement international vers la Suisse"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-10 lg:pl-10">
              <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Une réponse à <br/> <span className="text-[#00ad9f]">chaque profil.</span>
              </h2>
              <ul className="space-y-8">
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-slate-50 border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><Building2 className="h-7 w-7"/></div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Expatriés & Diplomates</h4>
                    <p className="text-slate-500 font-light leading-relaxed">Service premium incluant l'emballage complet, le déballage et la réinstallation de votre intérieur pour une transition immédiate et sans effort vers Genève.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-slate-50 border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><Scale className="h-7 w-7"/></div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Groupage Économique</h4>
                    <p className="text-slate-500 font-light leading-relaxed">Optimisez vos frais de transport en mutualisant le trajet vers la Suisse avec d'autres clients, idéal pour les volumes de 5 à 15m³.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-slate-50 border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><CheckCircle2 className="h-7 w-7"/></div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Assistance Douanière</h4>
                    <p className="text-slate-500 font-light leading-relaxed">Préparation de tous les documents réglementaires (18.44, inventaire chiffré) pour garantir un passage en douane fluide et en règle.</p>
                  </div>
                </li>
              </ul>
              <div className="pt-4">
                <Button asChild variant="outline" className="rounded-full h-14 px-8 font-bold border-slate-200 text-slate-700 hover:text-[#00ad9f] hover:border-[#00ad9f] hover:bg-[#00ad9f]/5 transition-all">
                   <Link href="/services">Voir tous nos services</Link>
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section id="prix-demenagement-international" className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto max-w-4xl px-4 md:px-6 space-y-6">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Quel prix pour un déménagement France–Suisse ?</h2>
          <p className="text-lg leading-relaxed text-slate-600">Pour Genève, Lausanne ou Zurich, indiquez les deux adresses, la date de transfert du domicile, le volume, les accès et les objets nécessitant un traitement particulier. Le prix dépend aussi de l’itinéraire, de la manutention et du temps consacré aux formalités douanières.</p>
          <p className="text-lg leading-relaxed text-slate-600">Pour préparer une importation en Suisse, réunissez l’inventaire et les justificatifs de transfert du domicile. L’admission en franchise des effets personnels suppose notamment un usage antérieur d’au moins six mois et leur utilisation après l’arrivée. Le devis précise les prestations et les démarches prises en charge. Consultez les <a href="https://www.bazg.admin.ch/fr/demenagement-importation-procedure-a-suivre" className="font-semibold underline underline-offset-4">conditions officielles de la douane suisse</a>.</p>
          <p className="text-slate-600 leading-relaxed">Pour comparer les devis à prestations équivalentes, utilisez notre <Link href="/calculateur-volume" className="font-semibold underline underline-offset-4">calculateur de volume</Link>, consultez les <Link href="/tarif-demenagement" className="font-semibold underline underline-offset-4">critères de tarification</Link> et découvrez nos <Link href="/formules-de-demenagement" className="font-semibold underline underline-offset-4">formules de déménagement</Link>.</p>
          <p className="text-slate-600 leading-relaxed">Retrouvez notre service de <Link href="/demenagement-international" className="font-semibold underline underline-offset-4">déménagement international</Link> et nos informations pour les trajets <Link href="/demenagement-france-portugal" className="font-semibold underline underline-offset-4">France–Portugal</Link> et <Link href="/demenagement-france-espagne" className="font-semibold underline underline-offset-4">France–Espagne</Link>. Nous étudions les projets des <Link href="/demenagement-particuliers" className="font-semibold underline underline-offset-4">particuliers</Link> et les <Link href="/demenagement-entreprise-bureau" className="font-semibold underline underline-offset-4">transferts de bureaux</Link>.</p>
          <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal rounded-full py-3 bg-[#00ad9f] hover:bg-[#009286] text-white"><Link href="/demande-devis">Demander un devis France–Suisse <ArrowRight className="ml-2 h-4 w-4 shrink-0" /></Link></Button>
        </div>
      </section>

      {/* --- AVIS CLIENTS --- */}
      <VerifiedTestimonialsSection />

      {/* --- FAQ --- */}
      <section id="faq-switzerland" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Questions <span className="text-[#00ad9f]">fréquentes</span>
            </h2>
            <p className="text-lg text-slate-500 font-light">Tout ce qu'il faut savoir pour déménager sereinement vers la Suisse.</p>
          </div>
          
          <Accordion type="single" collapsible className="w-full space-y-4">
            {FAQS.map((item, i) => (
              <AccordionItem 
                value={`item-${i}`} 
                key={i} 
                className="bg-white border border-slate-200 rounded-2xl px-4 data-[state=open]:border-[#00ad9f]/40 data-[state=open]:shadow-md transition-all duration-300"
              >
                <AccordionTrigger className="text-lg font-bold text-slate-900 py-6 px-4 hover:no-underline hover:text-[#00ad9f] transition-colors text-left">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-500 text-base font-light leading-relaxed px-4 pb-6">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* --- GRAND CTA FINAL --- */}
      <section className="py-24 bg-white">
         <div className="container mx-auto px-4 md:px-6">
            <div className="relative rounded-[4rem] bg-[#0f172a] p-12 md:p-24 text-center overflow-hidden shadow-2xl isolate">
               
               <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00ad9f]/20 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3 pointer-events-none" />
               <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/3 pointer-events-none" />
               
               <div className="relative z-10 space-y-8">
                 <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight">
                    On organise votre <br className="hidden md:block"/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ad9f] to-teal-300">
                      départ pour la Suisse ?
                    </span>
                 </h2>
                 <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
                    Confiez votre projet à des experts de l'international. Contactez-nous pour une étude personnalisée incluant l'ingénierie douanière et recevez un devis ferme après étude.
                 </p>
                 
                 <div className="flex flex-col sm:flex-row justify-center gap-6 pt-6">
                    <Button size="lg" className="rounded-full h-16 px-10 text-lg font-bold bg-[#00ad9f] text-white hover:bg-[#009286] hover:scale-105 transition-all shadow-[0_20px_40px_-10px_rgba(0,173,159,0.4)]" asChild>
                       <Link href="/demande-devis">
                          Demander mon devis gratuit <ArrowRight className="ml-2 h-5 w-5" />
                       </Link>
                    </Button>
                 </div>
               </div>
            </div>
         </div>
      </section>

    </main>
  );
}
