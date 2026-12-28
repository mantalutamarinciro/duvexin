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
  Users, 
  Building2, 
  Truck, 
  ArrowRight, 
  ChevronRight, 
  Map,
  Waves,
  Briefcase,
  Home,
  LayoutGrid,
  ShieldAlert
} from "lucide-react";

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "Déménageur Val-de-Marne (94) | Devis gratuit",
  description: "Entreprise de déménagement dans le Val-de-Marne (94) : maisons, appartements et bureaux à Créteil, Vitry-sur-Seine et Vincennes. Devis gratuit.",
  alternates: {
    canonical: "https://demenagementduvexin.fr/demenagement-val-de-marne-94",
  }
};


const VAL_DE_MARNE_CITIES = [
  { name: "Alfortville", link: "/demenagement-alfortville-94140" },
  { name: "Arcueil", link: "/demenagement-arcueil-94110" },
  { name: "Cachan", link: "/demenagement-cachan-94230" },
  { name: "Champigny-sur-Marne", link: "/demenagement-champigny-sur-marne-94500"},
  { name: "Charenton-le-Pont", link: "/demenagement-charenton-le-pont-94220"},
  { name: "Choisy-le-Roi", link: "/demenagement-choisy-le-roi-94600" },
  { name: "Créteil", link: "/demenagement-creteil-94000"},
  { name: "Fontenay-sous-Bois", link: "/demenagement-fontenay-sous-bois-94120"},
  { name: "Ivry-sur-Seine", link: "/demenagement-ivry-sur-seine-94200"},
  { name: "L'Haÿ-les-Roses", link: "/demenagement-lhay-les-roses-94240"},
  { name: "Le Perreux-sur-Marne", link: "/demenagement-le-perreux-sur-marne-94170" },
  { name: "Maisons-Alfort", link: "/demenagement-maisons-alfort-94700"},
  { name: "Nogent-sur-Marne", link: "/demenagement-nogent-sur-marne-94130" },
  { name: "Saint-Mandé", link: "/demenagement-saint-mande-94220" },
  { name: "Saint-Maur-des-Fossés", link: "/demenagement-saint-maur-des-fosses-94100"},
  { name: "Vincennes", link: "/demenagement-vincennes-94300" },
  { name: "Vitry-sur-Seine", link: "/demenagement-vitry-sur-seine-94400"},
  { name: "Villejuif", link: "/demenagement-villejuif-94800"},
];

const WHY_US_ITEMS = [
  {
    icon: MapPin,
    title: "Trajet et portage",
    description: "Précisez les deux adresses, la distance de portage et les accès du camion."
  },
  {
    icon: Building2,
    title: "Accès en étage",
    description: "Indiquez l’étage, les dimensions de l’ascenseur et celles des meubles encombrants. Un monte-meubles peut être étudié selon la façade et l’espace disponible."
  },
  {
    icon: ShieldAlert,
    title: "Stationnement du camion",
    description: "Vérifiez les règles de stationnement auprès de la commune et demandez qui effectue la démarche avant de valider le devis."
  },
  {
    icon: Users,
    title: "Protection du mobilier",
    description: "Recensez les objets fragiles et les meubles à démonter pour préciser les protections et prestations au devis."
  }
];

const FAQS = [
  { 
    question: "Comment gérez-vous le stationnement dans les zones denses comme Vincennes ?", 
    answer: "Les modalités et délais varient selon la commune et l’adresse. Vérifiez les conditions auprès de la mairie et demandez que le devis précise qui dépose la demande."
  },
  { 
    question: "Intervenez-vous dans les tours et grands ensembles de Créteil ?", 
    answer: "Indiquez l’étage et les dimensions des portes, de la cabine et de l’escalier. Vérifiez auprès du gestionnaire si un créneau d’utilisation doit être réservé."
  },
  { 
    question: "Déménagez-vous les maisons en bord de Marne (Saint-Maur, Le Perreux) ?", 
    answer: "Précisez la largeur du portail, la distance entre le camion et l’entrée et la place disponible pour manœuvrer. Ajoutez les meubles et cartons des annexes à l’inventaire."
  },
  { 
    question: "Proposez-vous le transfert d'entreprises dans le Val-de-Marne ?", 
    answer: "Pour un transfert de bureaux, indiquez le mobilier, les archives et les équipements à déplacer, ainsi que les accès de livraison et vos dates de reprise."
  },
  {
    question: "Combien coûte un déménagement dans le Val-de-Marne ?",
    answer: "Le prix dépend du volume, de la distance, des accès aux deux adresses et des prestations retenues. Un devis personnalisé tient également compte du stationnement, des étages et du portage."
  }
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
  name: "Déménagement dans le Val-de-Marne (94)",
  serviceType: "Service de déménagement",
  url: "https://demenagementduvexin.fr/demenagement-val-de-marne-94",
  areaServed: { "@type": "AdministrativeArea", name: "Val-de-Marne" },
  provider: { "@type": "MovingCompany", name: "Déménagement du Vexin", url: "https://demenagementduvexin.fr/" },
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://demenagementduvexin.fr/" },
    { "@type": "ListItem", position: 2, name: "Zones d’intervention", item: "https://demenagementduvexin.fr/zones-intervention" },
    { "@type": "ListItem", position: 3, name: "Val-de-Marne (94)", item: "https://demenagementduvexin.fr/demenagement-val-de-marne-94" },
  ],
};

export default function ValDeMarnePage() {
  return (
    <main className="bg-slate-50 min-h-screen selection:bg-[#00ad9f]/20 selection:text-[#00ad9f]">
      <script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script id="val-de-marne-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceStructuredData) }} />
      <script id="val-de-marne-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[70vh] flex flex-col justify-center bg-[#0b0f19] text-white pt-32 lg:pt-40 pb-20 overflow-hidden">
        <Image 
          src="/images/entete-pages.webp"
          alt="Équipement et équipe de déménagement"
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
            <Link href="/zones-intervention" className="hover:text-white transition-colors">Zones d'intervention</Link>
            <ChevronRight className="h-3 w-3 mx-3 opacity-50" />
            <span className="text-[#00ad9f]">Val-de-Marne (94)</span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-teal-300 mb-8 shadow-sm backdrop-blur-md">
              <Map className="h-4 w-4" />
              Expert Île-de-France Sud-Est
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              Votre déménageur dans le <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ad9f] to-teal-200">
                Val-de-Marne (94).
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-light">
              Déménagement du Vexin, entreprise basée à Méry-sur-Oise, intervient dans le Val-de-Marne pour les départs et les arrivées de particuliers et d’entreprises. De Créteil à Vincennes, demandez un devis gratuit établi selon le volume, les deux adresses et les prestations.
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
                Préparer votre déménagement <br/> <u className="decoration-[#00ad9f] decoration-4 underline-offset-4">dans les communes du 94</u>.
              </h2>
              <div className="space-y-5 text-lg text-slate-500 font-light leading-relaxed">
                <p>
                  Vous quittez un appartement à <Link href="/demenagement-ivry-sur-seine-94200" className="font-semibold underline underline-offset-4">Ivry-sur-Seine</Link> ou à <Link href="/demenagement-vincennes-94300" className="font-semibold underline underline-offset-4">Vincennes</Link> ? Relevez les étages, les dimensions de l’ascenseur et la distance de portage. Pour une maison à Saint-Maur ou au Perreux, ajoutez les dépendances, le portail et le mobilier extérieur à l’inventaire.
                </p>
                <p>
                  Pour un transfert professionnel à <Link href="/demenagement-creteil-94000" className="font-semibold underline underline-offset-4">Créteil</Link> ou <Link href="/demenagement-vitry-sur-seine-94400" className="font-semibold underline underline-offset-4">Vitry-sur-Seine</Link>, précisez le mobilier de bureaux, les archives, les contraintes d’accès et les dates souhaitées. Les moyens de protection, de transport et de manutention seront définis selon le projet.
                </p>
              </div>
              
              <div className="pt-6 flex items-start gap-5">
                 <div className="h-16 w-16 rounded-2xl bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100">
                    <LayoutGrid className="h-8 w-8 text-[#00ad9f]" />
                 </div>
                 <div>
                   <h3 className="text-xl font-bold text-slate-900 mb-1">Coordonner les deux adresses</h3>
                   <p className="text-slate-500 font-light">Décrivez les accès et les créneaux possibles aux deux adresses pour préparer l’intervention.</p>
                 </div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute -inset-4 bg-slate-100 rounded-[3rem] rotate-3 transform-gpu -z-10 transition-transform duration-700 group-hover:-rotate-1" />
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                <Image
                  src="/images/zones/demenagement-val-de-marne.webp"
                  alt="Équipe de déménagement professionnelle en intervention dans le 94"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- CITIES GRID --- */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00ad9f]/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900">
              Nos villes d'intervention dans le 94
            </h2>
            <p className="text-lg text-slate-500 font-light">
              Cliquez sur votre ville pour découvrir nos services personnalisés.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 max-w-7xl mx-auto">
            {VAL_DE_MARNE_CITIES.sort((a,b) => a.name.localeCompare(b.name)).map((city) => (
              <Link 
                href={city.link} 
                key={city.name}
                className="group flex min-h-16 items-center justify-between gap-3 bg-white px-5 py-3 border border-slate-200 hover:border-[#00ad9f] hover:shadow-lg rounded-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <span className="font-bold text-slate-700 group-hover:text-[#00ad9f] transition-colors">Déménagement à {city.name}</span>
                <div className="h-8 w-8 shrink-0 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-[#00ad9f]/10 transition-colors">
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#00ad9f] transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section id="why-us-94" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <h2 className="mb-10 text-center text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Les informations à préparer pour votre devis dans le 94</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {WHY_US_ITEMS.map((item, index) => (
              <div key={index} className="bg-slate-50 border border-slate-100 p-10 rounded-[2.5rem] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-500 group">
                <div className="h-16 w-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-8 group-hover:bg-[#00ad9f] transition-colors duration-500">
                   <item.icon className="h-8 w-8 text-[#00ad9f] group-hover:text-white transition-colors duration-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
                <p className="text-sm text-slate-500 font-light leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SERVICES RÉSUMÉ --- */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            
            <div className="order-2 lg:order-1 relative group">
              <div className="absolute inset-0 bg-[#00ad9f] transform -translate-x-4 translate-y-4 rounded-[2.5rem] opacity-10 -z-10 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                <Image
                  src="/images/services/emballage-demenagement.webp"
                  alt="Protection du mobilier dans le Val-de-Marne"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-10 lg:pl-10">
              <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Des solutions pour <br/> <span className="text-[#00ad9f]">chaque profil du 94.</span>
              </h2>
              <ul className="space-y-8">
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-white border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><Building2 className="h-7 w-7"/></div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Appartements et résidences</h3>
                    <p className="text-slate-500 font-light leading-relaxed">Pour un studio à <Link href="/demenagement-cachan-94230" className="font-semibold underline underline-offset-4">Cachan</Link>, un appartement à <Link href="/demenagement-villejuif-94800" className="font-semibold underline underline-offset-4">Villejuif</Link> ou du mobilier fragile à <Link href="/demenagement-nogent-sur-marne-94130" className="font-semibold underline underline-offset-4">Nogent-sur-Marne</Link>, les moyens de manutention sont étudiés selon les étages, les ouvertures et l’espace disponible. Découvrez nos <Link href="/demenagement-particuliers" className="font-semibold underline underline-offset-4">prestations pour particuliers</Link>.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-white border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><Waves className="h-7 w-7"/></div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Maisons et pavillons</h3>
                    <p className="text-slate-500 font-light leading-relaxed">À Saint-Maur ou Nogent, renseignez les accès extérieurs, les dépendances et les objets encombrants pour préparer le volume et les protections du mobilier.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-white border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><Briefcase className="h-7 w-7"/></div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Déménagement d’entreprises</h3>
                    <p className="text-slate-500 font-light leading-relaxed">À Créteil, Rungis et dans les autres communes du 94, préparez le transfert par poste de travail et indiquez les créneaux d’accès aux locaux. Consultez nos <Link href="/demenagement-entreprise-bureau" className="font-semibold underline underline-offset-4">prestations de transfert de bureaux</Link>.</p>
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

      <section className="py-16 md:py-20 bg-white" aria-labelledby="val-de-marne-prix">
        <div className="container mx-auto max-w-4xl px-4 md:px-6">
          <h2 id="val-de-marne-prix" className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Quel prix pour un déménagement dans le Val-de-Marne ?</h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">Un déménagement entre deux communes proches peut demander davantage de manutention si les accès sont difficiles. Le devis prend en compte le volume, le trajet, les étages, les conditions de stationnement et la formule choisie, de l’Économique au Prestige.</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <Button asChild className="h-auto min-h-11 whitespace-normal rounded-full py-3"><Link href="/demande-devis">Demander mon devis gratuit dans le 94 <ArrowRight className="ml-2 h-4 w-4 shrink-0" /></Link></Button>
            <Link href="/calculateur-volume" className="font-semibold underline underline-offset-4">Estimer mon volume</Link>
            <Link href="/tarif-demenagement" className="font-semibold underline underline-offset-4">Comprendre les tarifs</Link>
            <Link href="/formules-de-demenagement" className="font-semibold underline underline-offset-4">Comparer les formules</Link>
          </div>
        </div>
      </section>

      {/* --- AVIS CLIENTS --- */}
      <VerifiedTestimonialsSection />

      {/* --- FAQ --- */}
      <section id="faq-94" className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Questions <span className="text-[#00ad9f]">fréquentes</span>
            </h2>
            <p className="text-lg text-slate-500 font-light">Tout savoir pour préparer votre installation réussie dans le Val-de-Marne.</p>
          </div>
          
          <Accordion type="single" collapsible className="w-full space-y-4">
            {FAQS.map((item, i) => (
              <AccordionItem 
                value={`item-${i}`} 
                key={i} 
                className="bg-slate-50 border border-slate-100 rounded-2xl px-4 data-[state=open]:border-[#00ad9f]/30 data-[state=open]:bg-white data-[state=open]:shadow-md transition-all duration-300"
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
      <section className="py-24 bg-slate-50">
         <div className="container mx-auto px-4 md:px-6">
            <div className="relative rounded-[4rem] bg-[#0f172a] p-12 md:p-24 text-center overflow-hidden shadow-2xl isolate">
               
               <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00ad9f]/20 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3 pointer-events-none" />
               <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/3 pointer-events-none" />
               
               <div className="relative z-10 space-y-8">
                 <h2 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight">
                    On organise votre <br className="hidden md:block"/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ad9f] to-teal-300">
                      départ vers le 94 ?
                    </span>
                 </h2>
                 <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
                    Indiquez vos deux adresses, le volume estimé et la date souhaitée pour obtenir un devis adapté.
                 </p>
                 
                 <div className="flex flex-col sm:flex-row justify-center gap-6 pt-6">
                    <Button size="lg" className="rounded-full h-16 px-10 text-lg font-bold bg-[#00ad9f] text-white hover:bg-[#009286] hover:scale-105 transition-all shadow-[0_20px_40px_-10px_rgba(0,173,159,0.4)]" asChild>
                       <Link href="/demande-devis">
                          Demander mon devis gratuit <ArrowRight className="ml-2 h-5 w-5" />
                       </Link>
                    </Button>
                    <Button size="lg" variant="outline" className="rounded-full h-16 px-10 text-lg font-bold border-slate-700 text-primary hover:bg-white hover:text-slate-900 transition-all backdrop-blur-sm" asChild>
                       <a href="tel:+33130751235">Appeler un conseiller</a>
                    </Button>
                 </div>
               </div>
            </div>
         </div>
      </section>

    </main>
  );
}
