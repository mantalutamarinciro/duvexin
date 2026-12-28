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
  Factory,
  ArrowRight, 
  ChevronRight, 
  Map,
  Construction,
  Home,
  Briefcase
} from "lucide-react";

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "Déménageur Ivry-sur-Seine (94200) | Devis gratuit",
  description: "Déménagement à Ivry-sur-Seine : appartements, lofts et bureaux. Anticipez les accès et le stationnement, puis demandez votre devis gratuit.",
  alternates: {
    canonical: "https://demenagementduvexin.fr/demenagement-ivry-sur-seine-94200",
  }
};


const WHY_US_ITEMS = [
  {
    icon: MapPin,
    title: "Expertise d'Ivry-sur-Seine",
    description: "Des bords de Seine aux nouveaux quartiers Ivry Confluences, nous maîtrisons chaque accès spécifique du 94200."
  },
  {
    icon: Building2,
    title: "Gestion des Accès Denses",
    description: "Équipes formées aux rues étroites et aux immeubles collectifs d'Ivry avec déploiement rapide de monte-meubles."
  },
  {
    icon: Factory,
    title: "Transferts Industriels & Pro",
    description: "Expérience reconnue dans le déménagement d'ateliers, de bureaux et de parcs machines lourds ou fragiles."
  },
  {
    icon: ShieldCheck,
    title: "Sérénité Administrative",
    description: "Gestion complète des demandes d'autorisation de stationnement auprès de la mairie d'Ivry-sur-Seine."
  }
];

const FAQS = [
  { 
    question: "Comment organisez-vous un déménagement dans le centre d'Ivry ?", 
    answer: "Ivry est une ville en pleine mutation avec de nombreux chantiers. Nous réalisons une analyse préalable pour choisir le véhicule adapté. Les délais et conditions d’autorisation de stationnement doivent être confirmés auprès de la commune avant la date du déménagement."
  },
  { 
    question: "Déménagez-vous les entreprises et ateliers ?", 
    answer: "Oui, c'est l'un de nos points forts. Nous accompagnons les professionnels pour des transferts de bureaux ou d'ateliers de production. Nous pouvons intervenir le week-end pour minimiser l'impact sur votre activité."
  },
  { 
    question: "Comment protégez-vous les parties communes de mon immeuble ?", 
    answer: "Nous utilisons des protections spécifiques : capitonnage des ascenseurs, protections de sols et de cadres de portes. Les protections sont adaptées aux surfaces et aux contraintes des lieux."
  },
  { 
    question: "Proposez-vous des formules pour les petits appartements ?", 
    answer: "Absolument. Notre formule 'Économique' est parfaite pour les studios ou petits T2. Vous emballez vos cartons, et nos professionnels assurent la manutention lourde et le transport sécurisé."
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
  name: "Déménagement à Ivry-sur-Seine",
  serviceType: "Service de déménagement",
  url: "https://demenagementduvexin.fr/demenagement-ivry-sur-seine-94200",
  areaServed: { "@type": "City", name: "Ivry-sur-Seine" },
  provider: { "@type": "MovingCompany", name: "Déménagement du Vexin", url: "https://demenagementduvexin.fr/" },
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://demenagementduvexin.fr/" },
    { "@type": "ListItem", position: 2, name: "Val-de-Marne (94)", item: "https://demenagementduvexin.fr/demenagement-val-de-marne-94" },
    { "@type": "ListItem", position: 3, name: "Ivry-sur-Seine", item: "https://demenagementduvexin.fr/demenagement-ivry-sur-seine-94200" },
  ],
};

export default function IvrySurSeinePage() {
  return (
    <main className="bg-slate-50 min-h-screen selection:bg-[#00ad9f]/20 selection:text-[#00ad9f]">
      <script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script id="city-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceStructuredData) }} />
      <script id="city-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[60vh] flex flex-col justify-center bg-[#0b0f19] text-white pt-24 pb-16 overflow-hidden">
        <Image 
          src="/images/entete-pages.webp"
          alt="Déménageur professionnel préparant une intervention"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-30 mix-blend-luminosity grayscale-[40%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0b0f19] via-[#0b0f19]/80 to-transparent" />
        
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <nav className="flex items-center text-xs font-medium text-slate-400 mb-8" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white transition-colors">Accueil</Link>
            <ChevronRight className="h-3 w-3 mx-2" />
            <Link href="/demenagement-val-de-marne-94" className="hover:text-white transition-colors">Val-de-Marne (94)</Link>
            <ChevronRight className="h-3 w-3 mx-2" />
            <span className="text-white">Ivry-sur-Seine</span>
          </nav>

          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#00ad9f]/30 bg-[#00ad9f]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#00ad9f] mb-6 shadow-sm">
              <Construction className="h-4 w-4" />
              Expert Déménagement Urbain & Pro
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-6 leading-[1.1]">
              Votre déménageur <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ad9f] to-teal-200">
                à Ivry-sur-Seine (94200).
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-light">
              Déménagement du Vexin prépare les départs et les arrivées à Ivry-sur-Seine, pour les logements comme pour les locaux professionnels. Chaque proposition est établie selon le volume, la distance et les conditions d’accès.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="rounded-full h-14 px-8 text-base bg-[#00ad9f] hover:bg-[#009286] text-white shadow-lg shadow-[#00ad9f]/20 transition-all hover:scale-105" asChild>
                <Link href="/demande-devis">
                  Obtenir mon devis gratuit <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* --- INTRO SECTION --- */}
      <section className="py-20 lg:py-32 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="space-y-6 relative z-10">
              <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Une logistique agile pour <br/> <u className="decoration-[#00ad9f] decoration-4 underline-offset-4">une ville en pleine mutation</u>.
              </h2>
              <p className="text-lg text-slate-500 leading-relaxed">
                Ivry-sur-Seine est un territoire dynamique, mêlant héritage industriel et nouveaux quartiers d'habitation modernes. Déménager dans cet environnement urbain complexe exige une agilité technique et une parfaite connaissance des flux de circulation locaux.
              </p>
              <p className="text-lg text-slate-500 leading-relaxed">
                Chez Déménagement du Vexin, nous accompagnons cette transformation. Loft en bord de Seine ou transfert d'entreprise, la prestation est préparée selon les accès et les contraintes du site.
              </p>
              
              <div className="pt-6 flex items-center gap-4">
                 <div className="h-14 w-14 rounded-full bg-[#00ad9f]/10 flex items-center justify-center shrink-0">
                    <Building2 className="h-7 w-7 text-[#00ad9f]" />
                 </div>
                 <div className="text-slate-900 font-bold text-lg">
                   Expertise Zones Denses,<br/> <span className="text-slate-500 font-normal text-sm">maîtrise des accès lofts et plateaux industriels.</span>
                 </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="absolute -inset-4 bg-slate-100 rounded-[3rem] rotate-3 transform-gpu -z-10 transition-transform duration-700 hover:rotate-6" />
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border border-slate-100">
                <Image
                  src="/images/accueil/equipe-demenagement-du-vexin.webp"
                  alt="Équipe de Déménagement du Vexin"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section id="why-us-ivry" className="py-20 lg:py-32 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
              Le bon choix pour le 94
            </h2>
            <p className="text-lg text-slate-500 font-light">
              Notre parfaite connaissance du Val-de-Marne est votre meilleure garantie de ponctualité.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {WHY_US_ITEMS.map((item, index) => (
              <div key={index} className="bg-white border border-slate-200 p-8 rounded-[2rem] shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                <div className="h-14 w-14 rounded-2xl bg-[#00ad9f]/10 flex items-center justify-center mb-6 group-hover:bg-[#00ad9f] transition-colors duration-300">
                   <item.icon className="h-7 w-7 text-[#00ad9f] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SERVICES RÉSUMÉ --- */}
      <section className="py-20 lg:py-32 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            
            <div className="order-2 lg:order-1 relative">
              <div className="absolute inset-0 bg-[#00ad9f] transform -translate-x-4 translate-y-4 rounded-[2rem] opacity-10 -z-10" />
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-xl border border-slate-100">
                <Image
                  src="/images/services/emballage-demenagement.webp"
                  alt="Emballage de matériel pour un déménagement"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-8 lg:pl-10">
              <h2 className="text-3xl lg:text-4xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Une réponse à <br/> <span className="text-[#00ad9f]">chaque profil.</span>
              </h2>
              <ul className="space-y-6 pt-2">
                <li className="flex items-start gap-4">
                  <div className="p-2 bg-slate-50 border border-slate-100 rounded-xl text-[#00ad9f] shrink-0 mt-1"><Building2 className="h-5 w-5"/></div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Appartements & Résidences</h4>
                    <p className="text-slate-500 mt-1 leading-relaxed">Protection totale des parties communes et utilisation de monte-meubles pour les accès en étage en zone dense.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-2 bg-slate-50 border border-slate-100 rounded-xl text-[#00ad9f] shrink-0 mt-1"><Briefcase className="h-5 w-5"/></div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Transferts de Bureaux & Ateliers</h4>
                    <p className="text-slate-500 mt-1 leading-relaxed">Logistique dédiée aux entreprises ivryennes : emballage informatique sécurisé et manutention lourde spécialisée.</p>
                  </div>
                </li>
                <li className="flex items-start gap-4">
                  <div className="p-2 bg-slate-50 border border-slate-100 rounded-xl text-[#00ad9f] shrink-0 mt-1"><CheckCircle2 className="h-5 w-5"/></div>
                  <div>
                    <h4 className="text-lg font-bold text-slate-900">Formules Modulables</h4>
                    <p className="text-slate-500 mt-1 leading-relaxed">De l'offre Éco pour les petits budgets au service Confort (emballage complet), nous adaptons notre intervention.</p>
                  </div>
                </li>
              </ul>
              <div className="pt-4">
                <Button asChild variant="outline" className="rounded-full h-12 px-8 font-semibold border-slate-300 text-slate-700 hover:text-[#00ad9f] hover:border-[#00ad9f] hover:bg-[#00ad9f]/5">
                   <Link href="/services">Voir tous nos services</Link>
                </Button>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- MAILLAGE LOCAL --- */}
      <section aria-labelledby="ivry-nearby-title" className="border-y border-slate-200 bg-slate-50 py-14">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto max-w-5xl">
            <h2 id="ivry-nearby-title" className="text-2xl font-extrabold tracking-tight text-slate-900 md:text-3xl">
              Déménager autour d’Ivry-sur-Seine
            </h2>
            <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
              Nous organisons également les déménagements dans les communes voisines du Val-de-Marne,
              avec une préparation adaptée aux accès urbains et au stationnement de chaque adresse.
            </p>
            <nav aria-label="Communes voisines d’Ivry-sur-Seine" className="mt-7 flex flex-wrap gap-3">
              {[
                ["Déménagement à Vitry-sur-Seine", "/demenagement-vitry-sur-seine-94400"],
                ["Déménagement à Villejuif", "/demenagement-villejuif-94800"],
                ["Déménagement à Créteil", "/demenagement-creteil-94000"],
                ["Déménagement à Vincennes", "/demenagement-vincennes-94300"],
              ].map(([label, href]) => (
                <Link
                  key={href}
                  href={href}
                  className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-[#00ad9f] hover:text-[#008f84]"
                >
                  {label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section id="prix-demenagement-local" className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto max-w-4xl px-4 md:px-6 space-y-6">
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Quel prix pour un déménagement à Ivry-sur-Seine ?</h2>
          <p className="text-lg leading-relaxed text-slate-600">Dans les résidences d’Ivry Confluences et les immeubles du centre-ville, renseignez les dimensions des accès, les éventuels travaux à proximité et l’emplacement possible du camion. Lorsque le logement est en étage, vérifiez les dimensions de l’ascenseur et des ouvertures.</p>
          <p className="text-lg leading-relaxed text-slate-600">Pour les lofts et anciens ateliers, signalez le mobilier encombrant et les équipements lourds ou fragiles. Pour un transfert vers Paris ou une autre commune du Val-de-Marne, précisez les horaires d’accès et les contraintes de livraison aux deux adresses.</p>
          <p className="text-slate-600 leading-relaxed">Le prix est établi selon le volume, la distance, les accès et les prestations retenues. Utilisez notre <Link href="/calculateur-volume" className="font-semibold underline underline-offset-4">calculateur de volume</Link>, consultez les <Link href="/tarif-demenagement" className="font-semibold underline underline-offset-4">critères de tarification</Link> et comparez les <Link href="/formules-de-demenagement" className="font-semibold underline underline-offset-4">formules de déménagement</Link> pour obtenir une proposition adaptée.</p>
          <p className="text-slate-600 leading-relaxed">Pour un déménagement entre communes, consultez nos pages dédiées à <Link href="/demenagement-creteil-94000" className="font-semibold underline underline-offset-4">Créteil</Link> et <Link href="/demenagement-vitry-sur-seine-94400" className="font-semibold underline underline-offset-4">Vitry-sur-Seine</Link> et notre <Link href="/demenagement-val-de-marne-94" className="font-semibold underline underline-offset-4">zone d’intervention dans le Val-de-Marne</Link>. Retrouvez aussi nos services pour <Link href="/demenagement-particuliers" className="font-semibold underline underline-offset-4">les particuliers</Link> et <Link href="/demenagement-entreprise-bureau" className="font-semibold underline underline-offset-4">les transferts de bureaux</Link>.</p>
          <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal rounded-full py-3 bg-[#00ad9f] hover:bg-[#009286] text-white"><Link href="/demande-devis">Demander un devis gratuit à Ivry-sur-Seine <ArrowRight className="ml-2 h-4 w-4 shrink-0" /></Link></Button>
        </div>
      </section>

      {/* --- AVIS CLIENTS --- */}
      <VerifiedTestimonialsSection />

      {/* --- FAQ --- */}
      <section id="faq-ivry" className="py-20 lg:py-32 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
              Questions <span className="text-[#00ad9f]">fréquentes</span>
            </h2>
            <p className="mt-4 text-lg text-slate-500">Nos réponses pour préparer votre installation réussie à Ivry.</p>
          </div>
          
          <Accordion type="single" collapsible className="w-full space-y-4">
            {FAQS.map((item, i) => (
              <AccordionItem 
                value={`item-${i}`} 
                key={i} 
                className="bg-white border border-slate-200 rounded-2xl px-2 data-[state=open]:border-[#00ad9f]/40 data-[state=open]:shadow-md transition-all duration-200"
              >
                <AccordionTrigger className="text-lg font-bold text-slate-900 py-6 px-4 hover:no-underline hover:text-[#00ad9f] transition-colors text-left">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-slate-500 text-base leading-relaxed px-4 pb-6">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* --- GRAND CTA FINAL --- */}
      <section className="py-20 bg-white">
         <div className="container mx-auto px-4 md:px-6">
            <div className="relative rounded-[3rem] bg-[#0f172a] p-10 md:p-16 lg:p-24 text-center overflow-hidden shadow-2xl isolate">
               
               <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00ad9f]/15 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3 pointer-events-none" />
               <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[100px] -z-10 -translate-x-1/3 translate-y-1/3 pointer-events-none" />
               
               <div className="relative z-10">
                 <h2 className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight mb-8 leading-tight">
                    On organise votre <br className="hidden md:block"/>
                    <span className="text-[#00ad9f]">départ d'Ivry ?</span>
                 </h2>
                 <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-light">
                    Ne laissez pas la densité urbaine vous stresser. Contactez nos équipes pour une visite technique et obtenez un devis gratuit personnalisé.
                 </p>
                 
                 <div className="flex flex-col sm:flex-row justify-center gap-6">
                    <Button size="lg" className="rounded-full h-14 px-10 text-base font-bold bg-[#00ad9f] text-white hover:bg-[#009286] hover:scale-105 transition-all shadow-[0_0_40px_-10px_rgba(0,173,159,0.4)] relative z-20" asChild>
                       <Link href="/demande-devis">
                          Demander mon devis gratuit <ArrowRight className="ml-2 h-4 w-4" />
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
