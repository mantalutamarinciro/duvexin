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
  Home, 
  Users, 
  Building, 
  Truck,
  ArrowRight,
  ChevronRight,
  Map,
  Route
} from "lucide-react";

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "Déménageur à Argenteuil (95100) | Devis gratuit",
  description: "Déménagez à Argenteuil, du Val d’Argent aux Coteaux. Étude des accès, du volume et du stationnement pour votre maison ou appartement. Devis gratuit.",
  alternates: {
    canonical: "https://demenagementduvexin.fr/demenagement-argenteuil-95100",
  }
};


const WHY_US_ITEMS = [
  {
    icon: MapPin,
    title: "Expertise d'Argenteuil",
    description: "Du Val d’Argent aux Coteaux, nous étudions les accès propres à votre adresse, le type de logement et le trajet jusqu’au véhicule."
  },
  {
    icon: Building,
    title: "Maîtrise Urbaine",
    description: "Pour les immeubles et résidences, nous vérifions les ascenseurs, escaliers et possibilités de manutention par l’extérieur selon les conditions d’accès."
  },
  {
    icon: Route,
    title: "Accès A15 / A86",
    description: "Nous préparons les trajets en tenant compte des grands axes, des horaires et des conditions de circulation annoncées."
  },
  {
    icon: ShieldCheck,
    title: "Sérénité Administrative",
    description: "Nous déterminons les besoins de réservation ou d’autorisation de stationnement et précisons les démarches à prévoir avant l’intervention."
  }
];

const FAQS = [
  { question: "Le stationnement est-il compliqué pour un déménagement à Argenteuil ?", answer: "Le stationnement peut être un défi à Argenteuil. Nous pouvons anticiper avec vous la demande d'autorisation municipale nécessaire, sous réserve de l'accord de la commune." },
  { question: "Déménagez-vous les appartements dans les grands ensembles ?", answer: "Oui. Nous étudions l’accès du camion, les dimensions de l’ascenseur et les escaliers. Un monte-meubles extérieur peut être envisagé après vérification de son emplacement et des passages disponibles." },
  { question: "Quelles sont vos formules pour un petit budget ?", answer: "Nous proposons la formule 'Économique'. Elle est idéale pour maîtriser vos coûts : vous emballez vos cartons, et nos professionnels assurent la manutention lourde, le calage en camion et le transport sécurisé." },
  { question: "Comment protégez-vous les parties communes de mon immeuble ?", answer: "Les protections des zones de passage sont définies selon la configuration et le règlement de la résidence. Précisez les consignes du gestionnaire dès la préparation du devis." },
  { question: "Combien coûte un déménagement à Argenteuil ?", answer: "Le prix dépend du volume, de la distance, des étages, des accès aux deux adresses et de la formule choisie. Un devis personnalisé permet de comparer ces prestations après avoir décrit votre projet." }
];

const faqStructuredData = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": FAQS.map(item => ({
    "@type": "Question",
    "name": item.question,
    "acceptedAnswer": { "@type": "Answer", "text": item.answer }
  }))
};

const serviceStructuredData = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Déménagement à Argenteuil (95100)",
  serviceType: "Service de déménagement",
  url: "https://demenagementduvexin.fr/demenagement-argenteuil-95100",
  areaServed: { "@type": "City", name: "Argenteuil" },
  provider: { "@type": "MovingCompany", name: "Déménagement du Vexin", url: "https://demenagementduvexin.fr/" },
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://demenagementduvexin.fr/" },
    { "@type": "ListItem", position: 2, name: "Val-d’Oise (95)", item: "https://demenagementduvexin.fr/demenagement-val-d-oise-95" },
    { "@type": "ListItem", position: 3, name: "Argenteuil", item: "https://demenagementduvexin.fr/demenagement-argenteuil-95100" },
  ],
};

export default function ArgenteuilPage() {
  return (
    <main className="bg-slate-50 min-h-screen selection:bg-[#00ad9f]/20 selection:text-[#00ad9f]">
      <script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script id="argenteuil-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceStructuredData) }} />
      <script id="argenteuil-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[70vh] flex flex-col justify-center bg-[#0b0f19] text-white pt-32 lg:pt-40 pb-20 overflow-hidden">
        <Image 
          src="/images/entete-pages.webp"
          alt="Déménageur professionnel en action"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30 mix-blend-luminosity grayscale-[20%] scale-105 animate-in fade-in duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-[#0b0f19]/80 to-transparent" />
        
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          
          {/* Fil d'Ariane Intégré au Hero */}
          <nav className="flex items-center text-[11px] font-black uppercase tracking-[0.2em] text-white/50 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <ChevronRight className="h-3 w-3 mx-3 opacity-50" />
            <Link href="/demenagement-val-d-oise-95" className="hover:text-white transition-colors">Val-d'Oise (95)</Link>
            <ChevronRight className="h-3 w-3 mx-3 opacity-50" />
            <span className="text-[#00ad9f]">Argenteuil</span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-teal-300 mb-8 shadow-sm backdrop-blur-md">
              <Map className="h-4 w-4" />
              Expert Local 95100
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              Votre déménagement <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ad9f] to-teal-200">
                à Argenteuil (95100).
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-light">
              Depuis Méry-sur-Oise, Déménagement du Vexin prépare votre déménagement de maison, d’appartement ou de bureaux à Argenteuil. Le devis tient compte du volume, des accès et de la formule choisie.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-5">
              <Button size="lg" className="rounded-full h-16 px-10 text-base font-bold bg-[#00ad9f] hover:bg-[#009286] text-white shadow-lg shadow-[#00ad9f]/20 transition-all hover:scale-105" asChild>
                <Link href="/demande-devis">
                  Obtenir mon devis gratuit <ArrowRight className="ml-2 h-5 w-5" />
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
                Préparer les accès <br/> <u className="decoration-[#00ad9f] decoration-4 underline-offset-4">à Argenteuil</u>.
              </h2>
              <div className="space-y-5 text-lg text-slate-500 font-light leading-relaxed">
                <p>
                  Pour un appartement dans le Val d’Argent ou en centre-ville, renseignez les étages, l’ascenseur, les badges et les éventuels créneaux d’accès à la résidence. Vérifiez aussi l’espace disponible pour le véhicule et la distance de portage.
                </p>
                <p>
                  Pour une maison aux Coteaux ou à Orgemont, pensez au volume du garage, de la cave et du jardin. Une photo du portail, des marches ou de l’allée facilite l’étude des moyens de manutention au départ comme à l’arrivée.
                </p>
              </div>
              
              <div className="pt-6 flex items-start gap-5">
                 <div className="h-16 w-16 rounded-2xl bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100">
                    <Building className="h-8 w-8 text-[#00ad9f]" />
                 </div>
                 <div>
                   <h3 className="text-xl font-bold text-slate-900 mb-1">Accès difficiles et stationnement</h3>
                   <p className="text-slate-500 font-light">Signalez les limitations de hauteur, les barrières et les emplacements de stationnement. Les autorisations nécessaires sont examinées en amont.</p>
                 </div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute -inset-4 bg-slate-100 rounded-[3rem] rotate-3 transform-gpu -z-10 transition-transform duration-700 group-hover:-rotate-1" />
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                <Image
                  src="/images/zones/demenagement-argenteuil.webp"
                  alt="Équipe de déménagement professionnelle à Argenteuil"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section id="why-us-argenteuil" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
              Pourquoi nous choisir ?
            </h2>
            <p className="text-lg text-slate-500 font-light">
              La force d'un réseau structuré couplée à la connaissance fine de votre terrain local.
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

      {/* --- SERVICES RÉSUMÉ --- */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            <div className="order-2 lg:order-1 relative group">
              <div className="absolute inset-0 bg-[#00ad9f] transform -translate-x-4 translate-y-4 rounded-[2.5rem] opacity-10 -z-10 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                <Image
                  src="/images/services/emballage-demenagement.webp"
                  alt="Déménageur protégeant du mobilier fragile avec soin"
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
                  <div className="p-4 bg-slate-50 border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><Building className="h-7 w-7"/></div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Appartements et résidences</h3>
                    <p className="text-slate-500 font-light leading-relaxed">La protection des parties communes et le recours éventuel à un monte-meubles sont définis après examen de la configuration de l’immeuble.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-slate-50 border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><Home className="h-7 w-7"/></div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Maisons et pavillons</h3>
                    <p className="text-slate-500 font-light leading-relaxed">Logistique adaptée pour les gros volumes des Coteaux ou du quartier d'Orgemont, avec respect de vos extérieurs.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-slate-50 border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><CheckCircle2 className="h-7 w-7"/></div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Formules de déménagement</h3>
                    <p className="text-slate-500 font-light leading-relaxed">De la formule Économique à Prestige, choisissez les tâches à effectuer vous-même et celles à confier à l’équipe. Consultez nos <Link href="/demenagement-particuliers" className="font-semibold underline underline-offset-4">prestations de déménagement pour particuliers</Link>.</p>
                  </div>
                </li>
              </ul>
              <div className="pt-4">
                <Button asChild variant="outline" className="rounded-full h-14 px-8 font-bold border-slate-200 text-slate-700 hover:text-[#00ad9f] hover:border-[#00ad9f] hover:bg-[#00ad9f]/5 transition-all">
                   <Link href="/formules-de-demenagement">Voir le détail des formules</Link>
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-slate-50" aria-labelledby="argenteuil-price">
        <div className="container mx-auto max-w-4xl px-4 md:px-6">
          <h2 id="argenteuil-price" className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Quel prix pour votre déménagement à Argenteuil ?</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">Pour établir un devis, indiquez vos deux adresses, la date souhaitée, le volume, les étages et les conditions de stationnement. Le coût évolue selon la distance de transport et les prestations d’emballage et de démontage retenues.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button asChild className="h-auto min-h-11 whitespace-normal rounded-full py-3"><Link href="/demande-devis">Demander mon devis gratuit à Argenteuil <ArrowRight className="ml-2 h-4 w-4 shrink-0" /></Link></Button>
            <Link href="/calculateur-volume" className="font-semibold underline underline-offset-4">Estimer mon volume</Link>
            <Link href="/tarif-demenagement" className="font-semibold underline underline-offset-4">Comprendre les tarifs</Link>
          </div>
          <p className="mt-5 text-slate-600">Vous déménagez aussi dans une commune voisine ? Consultez notre <Link href="/demenagement-val-d-oise-95" className="font-semibold underline underline-offset-4">service de déménagement dans le Val-d’Oise</Link>.</p>
        </div>
      </section>

      {/* --- AVIS CLIENTS --- */}
      <VerifiedTestimonialsSection />

      {/* --- FAQ --- */}
      <section id="faq-argenteuil" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Questions <span className="text-[#00ad9f]">fréquentes</span>
            </h2>
            <p className="text-lg text-slate-500 font-light">Nos réponses pour préparer votre installation en toute quiétude.</p>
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
                      départ d'Argenteuil ?
                    </span>
                 </h2>
                 <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
                    Ne laissez pas la logistique au hasard dans la plus grande ville du 95. Contactez nos équipes pour un devis gratuit et personnalisé.
                 </p>
                 
                 <div className="flex flex-col sm:flex-row justify-center gap-6 pt-6">
                    <Button size="lg" className="rounded-full h-16 px-10 text-lg font-bold bg-[#00ad9f] text-white hover:bg-[#009286] hover:scale-105 transition-all shadow-[0_20px_40px_-10px_rgba(0,173,159,0.4)]" asChild>
                       <Link href="/demande-devis">
                          Mon devis gratuit <ArrowRight className="ml-2 h-5 w-5" />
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
