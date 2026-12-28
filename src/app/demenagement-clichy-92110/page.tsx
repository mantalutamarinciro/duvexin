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
  Building, 
  ArrowRight, 
  ChevronRight, 
  Map,
  Briefcase,
  Waves,
  Building2
} from "lucide-react";

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "Déménageur Clichy (92110) | Devis gratuit",
  description: "Déménagement à Clichy : appartements, bureaux et accès urbains. Préparez votre inventaire et demandez un devis gratuit adapté.",
  alternates: {
    canonical: "https://demenagementduvexin.fr/demenagement-clichy-92110",
  }
};


const WHY_US_ITEMS = [
  {
    icon: MapPin,
    title: "Expertise de Clichy",
    description: "Du centre-ville ancien aux nouveaux éco-quartiers des bords de Seine, nous maîtrisons chaque accès et les plans de circulation du 92110."
  },
  {
    icon: Building,
    title: "Accès Urbains Denses",
    description: "Nos équipes sont habituées aux rues étroites, aux sens uniques et aux immeubles de grande hauteur nécessitant des monte-meubles."
  },
  {
    icon: Briefcase,
    title: "Pôle Tertiaire",
    description: "Préparation des transferts de bureaux selon l’inventaire, les accès et les créneaux disponibles."
  },
  {
    icon: ShieldCheck,
    title: "Sérénité Administrative",
    description: "Nous gérons intégralement pour vous les demandes d'autorisation de stationnement (voirie) auprès de la mairie de Clichy-la-Garenne."
  }
];

const FAQS = [
  { 
    question: "Le stationnement est-il complexe pour déménager à Clichy ?", 
    answer: "Clichy est une ville à très forte densité. C'est pourquoi nous prenons en charge la demande d'arrêté municipal pour réserver l'emplacement exact de notre camion. Les conditions de réservation, délais et responsabilités sont à confirmer avant l’intervention."
  },
  { 
    question: "Gérez-vous les transferts de bureaux d'entreprises ?", 
    answer: "Oui, c'est l'un de nos grands points forts. Clichy accueille de nombreux groupes internationaux. Nous proposons des transferts clé en main : inventaire, étiquetage, emballage informatique sécurisé, transfert d'archives confidentielles et remise en place selon vos plans (space planning)."
  },
  { 
    question: "Peut-on utiliser un monte-meubles dans les rues étroites ?", 
    answer: "C'est notre spécialité. Lors de la visite technique préalable, nous vérifions avec précision le passage pour nos échelles ou monte-meubles autoportés. Cet équipement permet de contourner des cages d'escalier trop exiguës et de sécuriser la descente de vos meubles volumineux (canapés, pianos)."
  },
  { 
    question: "Proposez-vous des formules pour les petits appartements ?", 
    answer: "Absolument. Notre formule 'Économique' est parfaitement adaptée aux studios et T2. Le principe : vous gérez l'emballage de vos cartons, et nos déménageurs professionnels s'occupent du plus lourd (protection du mobilier, manutention complexe, chargement et transport)."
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
  name: "Déménagement à Clichy",
  serviceType: "Service de déménagement",
  url: "https://demenagementduvexin.fr/demenagement-clichy-92110",
  areaServed: { "@type": "City", name: "Clichy" },
  provider: { "@type": "MovingCompany", name: "Déménagement du Vexin", url: "https://demenagementduvexin.fr/" },
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://demenagementduvexin.fr/" },
    { "@type": "ListItem", position: 2, name: "Hauts-de-Seine (92)", item: "https://demenagementduvexin.fr/demenagement-hauts-de-seine-92" },
    { "@type": "ListItem", position: 3, name: "Clichy", item: "https://demenagementduvexin.fr/demenagement-clichy-92110" },
  ],
};

export default function ClichyPage() {
  return (
    <main className="bg-slate-50 min-h-screen selection:bg-[#00ad9f]/20 selection:text-[#00ad9f]">
      <script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script id="city-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceStructuredData) }} />
      <script id="city-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[70vh] flex flex-col justify-center bg-[#0b0f19] text-white pt-32 lg:pt-40 pb-20 overflow-hidden">
        <Image 
          src="/images/entete-pages.webp"
          alt="Déménageur professionnel en pleine préparation logistique"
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
            <Link href="/demenagement-hauts-de-seine-92" className="hover:text-white transition-colors">Hauts-de-Seine (92)</Link>
            <ChevronRight className="h-3 w-3 mx-3 opacity-50" />
            <span className="text-[#00ad9f]">Clichy</span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-teal-300 mb-8 shadow-sm backdrop-blur-md">
              <Map className="h-4 w-4" />
              Expert Local 92
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              Votre déménageur <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ad9f] to-teal-200">
                à Clichy (92110).
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-light">
              Déménagement du Vexin intervient à Clichy-la-Garenne pour les départs et les arrivées de particuliers et d’entreprises. Nous préparons le transport selon le volume, les deux adresses et les contraintes de chargement.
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
                L'expertise d'un <br/> <u className="decoration-[#00ad9f] decoration-4 underline-offset-4">territoire en mouvement</u>.
              </h2>
              <div className="space-y-5 text-lg text-slate-500 font-light leading-relaxed">
                <p>
                  Clichy est une ville exceptionnellement dynamique, véritable carrefour stratégique entre Paris et les grands pôles d'activités du Nord francilien. Son urbanisme, mêlant anciens immeubles de rapport, rues étroites et nouveaux quartiers résidentiels en bord de Seine, exige une logistique très agile.
                </p>
                <p>
                  Chez <strong>Déménagement du Vexin</strong>, nous adaptons la préparation aux contraintes de Clichy. Appartement près du parc Salengro ou transfert vers le quartier tertiaire : accès, stationnement et protection sont étudiés avec votre projet.
                </p>
              </div>
              
              <div className="pt-6 flex items-start gap-5">
                 <div className="h-16 w-16 rounded-2xl bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100">
                    <Waves className="h-8 w-8 text-[#00ad9f]" />
                 </div>
                 <div>
                   <h3 className="text-xl font-bold text-slate-900 mb-1">Spécialiste Bords de Seine</h3>
                   <p className="text-slate-500 font-light">Maîtrise absolue des accès urbains, des zones d'activités et du stationnement complexe.</p>
                 </div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute -inset-4 bg-slate-100 rounded-[3rem] rotate-3 transform-gpu -z-10 transition-transform duration-700 group-hover:-rotate-1" />
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                <Image
                  src="/images/zones/demenagement-clichy.webp"
                  alt="Équipe de déménagement professionnelle en intervention à Clichy"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section id="why-us-clichy" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
              Le bon choix pour le 92
            </h2>
            <p className="text-lg text-slate-500 font-light">
              Notre connaissance millimétrée de Clichy est votre meilleure garantie de ponctualité et d'efficacité.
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
                  alt="Déménageur protégeant du mobilier professionnel avec soin"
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
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Appartements & Copropriétés</h4>
                    <p className="text-slate-500 font-light leading-relaxed">Protection totale des parties communes (ascenseurs, sols) et utilisation de monte-meubles pour les accès complexes en zone très dense.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-slate-50 border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><Briefcase className="h-7 w-7"/></div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Transferts de Bureaux B2B</h4>
                    <p className="text-slate-500 font-light leading-relaxed">Logistique sur-mesure dédiée aux entreprises clichoises : transfert informatique, d'archives et de mobiliers professionnels volumineux.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-slate-50 border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><CheckCircle2 className="h-7 w-7"/></div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Formules Totalement Modulables</h4>
                    <p className="text-slate-500 font-light leading-relaxed">De la formule 'Économique' (pour maîtriser vos coûts) à la prestation 'Prestige' (emballage complet), nous nous adaptons à votre budget.</p>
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

      <section id="prix-demenagement-local" className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto max-w-4xl px-4 md:px-6 space-y-6">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Quel prix pour un déménagement à Clichy ?</h2>
          <p className="text-lg leading-relaxed text-slate-600">Dans les immeubles du centre-ville, relevez les dimensions de l’ascenseur, les portes et les escaliers. Près des berges de Seine, indiquez les accès possibles au véhicule et la distance de portage, notamment lorsque la voie de livraison est éloignée de l’entrée.</p>
          <p className="text-lg leading-relaxed text-slate-600">Pour un transfert de bureaux à Clichy, joignez un inventaire des postes, des archives et des meubles à démonter. Précisez les créneaux de chargement, l’accès au monte-charge et les consignes du gestionnaire de l’immeuble.</p>
          <p className="text-slate-600 leading-relaxed">Le prix dépend du volume, de la distance, des accès et des prestations retenues. Utilisez notre <Link href="/calculateur-volume" className="font-semibold underline underline-offset-4">calculateur de volume</Link>, consultez les <Link href="/tarif-demenagement" className="font-semibold underline underline-offset-4">critères de tarification</Link> et comparez les <Link href="/formules-de-demenagement" className="font-semibold underline underline-offset-4">formules de déménagement</Link> sur la base du même inventaire.</p>
          <p className="text-slate-600 leading-relaxed">Pour un déménagement entre communes, retrouvez nos pages dédiées à <Link href="/demenagement-asnieres-sur-seine-92600" className="font-semibold underline underline-offset-4">Asnières-sur-Seine</Link> et <Link href="/demenagement-issy-les-moulineaux-92130" className="font-semibold underline underline-offset-4">Issy-les-Moulineaux</Link> et notre <Link href="/demenagement-hauts-de-seine-92" className="font-semibold underline underline-offset-4">zone d’intervention dans les Hauts-de-Seine</Link>. Nos services couvrent le <Link href="/demenagement-particuliers" className="font-semibold underline underline-offset-4">déménagement de particuliers</Link> et le <Link href="/demenagement-entreprise-bureau" className="font-semibold underline underline-offset-4">transfert de bureaux</Link>.</p>
          <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal rounded-full py-3 bg-[#00ad9f] hover:bg-[#009286] text-white"><Link href="/demande-devis">Demander un devis gratuit à Clichy <ArrowRight className="ml-2 h-4 w-4 shrink-0" /></Link></Button>
        </div>
      </section>

      {/* --- AVIS CLIENTS --- */}
      <VerifiedTestimonialsSection />

      {/* --- FAQ --- */}
      <section id="faq-clichy" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Questions <span className="text-[#00ad9f]">fréquentes</span>
            </h2>
            <p className="text-lg text-slate-500 font-light">Nos réponses pour préparer votre installation réussie à Clichy.</p>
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
                      départ de Clichy ?
                    </span>
                 </h2>
                 <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
                    Ne laissez pas la logistique urbaine complexe vous stresser. Contactez nos équipes pour une visite technique et recevez un devis gratuit personnalisé.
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
