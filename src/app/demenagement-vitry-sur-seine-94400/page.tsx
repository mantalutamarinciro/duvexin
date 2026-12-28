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
  Brush, 
  ArrowRight, 
  ChevronRight, 
  Map
} from "lucide-react";

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "Déménageur Vitry-sur-Seine (94400) | Devis gratuit",
  description: "Déménagement à Vitry-sur-Seine : accès en résidence, maisons, ateliers et objets fragiles. Estimez votre volume et demandez un devis gratuit.",
  alternates: {
    canonical: "https://demenagementduvexin.fr/demenagement-vitry-sur-seine-94400",
  }
};


const WHY_US_ITEMS = [
  {
    icon: MapPin,
    title: "Expertise de Vitry",
    description: "Du centre-ville aux vastes zones résidentielles, nous connaissons les rues, les sens uniques et les règles de stationnement."
  },
  {
    icon: Building,
    title: "Grands Ensembles",
    description: "Nos équipes ont l'habitude d'intervenir dans les grandes résidences et de gérer la logistique complexe des ascenseurs et couloirs."
  },
  {
    icon: Truck,
    title: "Matériel Adapté",
    description: "Si les accès sont restreints, nous déployons nos monte-meubles pour un passage par fenêtre rapide, discret et sécurisé."
  },
  {
    icon: Brush,
    title: "Soin et Attention",
    description: "Vitry étant une ville d'art, nous sommes formés pour emballer et transporter vos œuvres et objets fragiles avec la plus grande délicatesse."
  }
];

const FAQS = [
  { question: "Comment préparer un déménagement dans un grand immeuble à Vitry ?", answer: "Indiquez le bâtiment, l'étage, les dimensions de l'ascenseur et la distance entre l'entrée et l'emplacement possible du camion. Vérifiez auprès du gestionnaire les consignes d'accès, les horaires et les badges nécessaires. Signalez aussi les meubles qui ne passent pas dans l'ascenseur pour étudier leur manutention." },
  { question: "Comment préparer le stationnement du camion à Vitry ?", answer: "Décrivez l'emplacement envisagé et les contraintes connues à votre adresse. Si une autorisation est nécessaire, faites préciser les démarches, les délais et leur responsable avant le déménagement. La disponibilité d'un emplacement ne doit pas être considérée comme acquise avant confirmation." },
  { question: "Quelles informations fournir pour des œuvres ou du matériel d'atelier ?", answer: "Joignez un inventaire avec les dimensions, le poids estimé et la fragilité de chaque pièce. Précisez ce qui peut être démonté et ce qui nécessite une protection particulière. Les modalités d'emballage et de manutention doivent être définies avec l'équipe et précisées au devis." },
  { question: "Quelles sont vos formules pour un petit appartement ?", answer: "Comparez les formules Économique, Standard et Prestige selon les tâches que vous souhaitez réaliser. En Économique, vous préparez vos cartons ; le chargement, le transport et le déchargement sont pris en charge. Standard ajoute notamment le démontage du mobilier et l'emballage du fragile ; Prestige prévoit l'emballage complet. Consultez le détail des prestations pour choisir à partir du même inventaire." }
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
  name: "Déménagement à Vitry-sur-Seine",
  serviceType: "Service de déménagement",
  url: "https://demenagementduvexin.fr/demenagement-vitry-sur-seine-94400",
  areaServed: { "@type": "City", name: "Vitry-sur-Seine" },
  provider: { "@type": "MovingCompany", name: "Déménagement du Vexin", url: "https://demenagementduvexin.fr/" },
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://demenagementduvexin.fr/" },
    { "@type": "ListItem", position: 2, name: "Val-de-Marne (94)", item: "https://demenagementduvexin.fr/demenagement-val-de-marne-94" },
    { "@type": "ListItem", position: 3, name: "Vitry-sur-Seine", item: "https://demenagementduvexin.fr/demenagement-vitry-sur-seine-94400" },
  ],
};

export default function VitrySurSeinePage() {
  return (
    <main className="bg-slate-50 min-h-screen selection:bg-[#00ad9f]/20 selection:text-[#00ad9f]">
      <script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script id="city-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceStructuredData) }} />
      <script id="city-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />
      
      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[70vh] flex flex-col justify-center bg-[#0b0f19] text-white pt-32 lg:pt-40 pb-20 overflow-hidden">
        <Image 
          src="/images/entete-pages.webp"
          alt="Déménageur professionnel en pleine intervention"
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
            <Link href="/demenagement-val-de-marne-94" className="hover:text-white transition-colors">Val-de-Marne (94)</Link>
            <ChevronRight className="h-3 w-3 mx-3 opacity-50" />
            <span className="text-[#00ad9f]">Vitry-sur-Seine</span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-teal-300 mb-8 shadow-sm backdrop-blur-md">
              <Map className="h-4 w-4" />
              Expert Local 94400
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              Votre déménageur <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ad9f] to-teal-200">
                à Vitry-sur-Seine (94400).
              </span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-light">
              Notre équipe organise les déménagements à Vitry-sur-Seine, des appartements aux maisons et locaux professionnels. Le devis tient compte de l’inventaire, des accès et de la formule choisie.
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
                Une connaissance <br/> <u className="decoration-[#00ad9f] decoration-4 underline-offset-4">parfaite du terrain</u>.
              </h2>
              <div className="space-y-5 text-lg text-slate-500 font-light leading-relaxed">
                <p>
                  Déménager à Vitry-sur-Seine, la plus grande ville du Val-de-Marne, demande une connaissance approfondie de son tissu urbain dense et varié. C'est une ville en pleine transformation, avec l'arrivée de nouvelles infrastructures, qui présente des défis logistiques que seuls des professionnels locaux peuvent relever avec brio.
                </p>
                <p>
                  Pour un appartement en centre-ville, un grand ensemble résidentiel ou un atelier, <strong>Déménagement du Vexin</strong> étudie les accès et le volume à transporter. Pour un départ ou une arrivée dans une commune voisine, retrouvez notre <Link href="/demenagement-val-de-marne-94" className="font-semibold underline underline-offset-4">service de déménagement dans le Val-de-Marne</Link>.
                </p>
              </div>
              
              <div className="pt-6 flex items-start gap-5">
                 <div className="h-16 w-16 rounded-2xl bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100">
                    <Building className="h-8 w-8 text-[#00ad9f]" />
                 </div>
                 <div>
                   <h3 className="text-xl font-bold text-slate-900 mb-1">Spécialiste Immeubles</h3>
                   <p className="text-slate-500 font-light">Maîtrise absolue des accès difficiles et de la logistique en étage.</p>
                 </div>
              </div>
            </div>
            
            <div className="relative group">
              <div className="absolute -inset-4 bg-slate-100 rounded-[3rem] rotate-3 transform-gpu -z-10 transition-transform duration-700 group-hover:-rotate-1" />
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                <Image
                  src="/images/zones/demenagement-vitry-sur-seine.webp"
                  alt="Équipe professionnelle en intervention urbaine à Vitry"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section id="why-us-vitry" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
              Le bon choix pour Vitry
            </h2>
            <p className="text-lg text-slate-500 font-light">
              Notre proximité géographique est votre meilleure garantie pour un service ponctuel et réactif.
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
                  alt="Déménageur protégeant des objets d'art et du mobilier"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-10 lg:pl-10">
              <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Une réponse à <br/> <span className="text-[#00ad9f]">chaque projet.</span>
              </h2>
              <ul className="space-y-8">
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-slate-50 border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><Building className="h-7 w-7"/></div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Appartements & Résidences</h4>
                    <p className="text-slate-500 font-light leading-relaxed">Passage délicat dans les cages d'escaliers, utilisation de monte-meubles jusqu'aux étages élevés et protection des parties communes.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-slate-50 border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><Brush className="h-7 w-7"/></div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Bureaux & Ateliers d'Artistes</h4>
                    <p className="text-slate-500 font-light leading-relaxed">Transfert d'équipements professionnels, de matériel informatique et d'œuvres fragiles avec un emballage premium sur-mesure.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-slate-50 border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><CheckCircle2 className="h-7 w-7"/></div>
                  <div>
                    <h4 className="text-xl font-bold text-slate-900 mb-2">Formules Modulables</h4>
                    <p className="text-slate-500 font-light leading-relaxed">Comparez nos formules Économique, Standard et Prestige selon vos besoins en emballage, démontage du mobilier et transport.</p>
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
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Quel prix pour un déménagement à Vitry-sur-Seine ?</h2>
          <p className="text-lg leading-relaxed text-slate-600">Dans les grandes résidences du Plateau et du centre-ville, indiquez le bâtiment, l’étage, les badges nécessaires et la capacité de l’ascenseur. Pour une maison, précisez la largeur du portail, les marches et la distance de portage.</p>
          <p className="text-lg leading-relaxed text-slate-600">Pour un atelier ou du matériel artistique, joignez un inventaire détaillant dimensions, poids et fragilité. Les protections, le démontage éventuel et les moyens de manutention seront précisés dans le devis en fonction de ces informations.</p>
          <p className="text-slate-600 leading-relaxed">Le prix est établi selon le volume, la distance, les accès et les prestations retenues. Utilisez notre <Link href="/calculateur-volume" className="font-semibold underline underline-offset-4">calculateur de volume</Link>, consultez les <Link href="/tarif-demenagement" className="font-semibold underline underline-offset-4">critères de tarification</Link> et comparez les <Link href="/formules-de-demenagement" className="font-semibold underline underline-offset-4">formules de déménagement</Link> pour obtenir une proposition adaptée.</p>
          <p className="text-slate-600 leading-relaxed">Pour un déménagement entre communes, consultez nos pages dédiées à <Link href="/demenagement-creteil-94000" className="font-semibold underline underline-offset-4">Créteil</Link> et <Link href="/demenagement-ivry-sur-seine-94200" className="font-semibold underline underline-offset-4">Ivry-sur-Seine</Link> et notre <Link href="/demenagement-val-de-marne-94" className="font-semibold underline underline-offset-4">zone d’intervention dans le Val-de-Marne</Link>. Retrouvez aussi nos services pour <Link href="/demenagement-particuliers" className="font-semibold underline underline-offset-4">les particuliers</Link> et <Link href="/demenagement-entreprise-bureau" className="font-semibold underline underline-offset-4">les transferts de bureaux</Link>.</p>
          <Button asChild size="lg" className="h-auto min-h-12 whitespace-normal rounded-full py-3 bg-[#00ad9f] hover:bg-[#009286] text-white"><Link href="/demande-devis">Demander un devis gratuit à Vitry-sur-Seine <ArrowRight className="ml-2 h-4 w-4 shrink-0" /></Link></Button>
        </div>
      </section>

      {/* --- AVIS CLIENTS --- */}
      <VerifiedTestimonialsSection />

      {/* --- FAQ --- */}
      <section id="faq-vitry" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Questions <span className="text-[#00ad9f]">fréquentes</span>
            </h2>
            <p className="text-lg text-slate-500 font-light">Nos réponses pour une installation en toute quiétude à Vitry.</p>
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
                      départ de Vitry ?
                    </span>
                 </h2>
                 <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
                    Contactez nos spécialistes pour une analyse précise de votre projet et obtenez un devis gratuit en un rien de temps.
                 </p>
                 
                 <div className="flex flex-col sm:flex-row justify-center gap-6 pt-6">
                    <Button size="lg" className="rounded-full h-16 px-10 text-lg font-bold bg-[#00ad9f] text-white hover:bg-[#009286] hover:scale-105 transition-all shadow-[0_20px_40px_-10px_rgba(0,173,159,0.4)]" asChild>
                       <Link href="/demande-devis">
                          Mon devis gratuit pour Vitry <ArrowRight className="ml-2 h-5 w-5" />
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
