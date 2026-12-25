import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LocalMovingGuide } from "@/components/local-moving-guide";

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
  History,
  Home,
  Briefcase,
  Boxes
} from "lucide-react";

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "Déménageur à Saint-Ouen-l’Aumône (95310) | Devis gratuit",
  description: "Déménagement de maison, d’appartement ou de bureaux à Saint-Ouen-l’Aumône, des Béthunes au centre-ville. Étude des accès et du volume. Devis gratuit.",
  alternates: {
    canonical: "https://demenagementduvexin.fr/demenagement-saint-ouen-l-aumone-95310",
  }
};


const WHY_US_ITEMS = [
  {
    icon: MapPin,
    title: "Maîtrise du 95310",
    description: "Du centre-ville aux zones d’activités, nous étudions les accès aux deux adresses et l’emplacement possible du véhicule."
  },
  {
    icon: Factory,
    title: "Transfert de bureaux",
    description: "Aux Béthunes, au Vert-Galant ou aux Épluches, préparez votre inventaire, les créneaux d’accès aux locaux et les contraintes de manutention."
  },
  {
    icon: Boxes,
    title: "Logistique Adaptée",
    description: "Le véhicule et les moyens de manutention sont définis selon le volume, les dimensions du mobilier et les accès disponibles."
  },
  {
    icon: ShieldCheck,
    title: "Sérénité Administrative",
    description: "Les besoins de réservation ou d’autorisation de stationnement sont étudiés avant le déménagement et les démarches vous sont précisées."
  }
];

const FAQS = [
  {
    question: "Comment organisez-vous un déménagement d'entreprise aux Béthunes ?",
    answer: "Nous préparons le volume de mobilier, d’informatique et d’archives à transférer, ainsi que l’accès aux locaux. Le calendrier et les contraintes propres au matériel sont étudiés avec l’entreprise avant le devis."
  },
  {
    question: "Je déménage dans un pavillon, comment protégez-vous mon intérieur ?",
    answer: "Nous pouvons installer des tapis de passage et des protections adaptées aux angles de murs et aux encadrements de portes avant la manutention."
  },
  {
    question: "Déménagez-vous sur de longues distances depuis Saint-Ouen-l'Aumône ?",
    answer: "Oui, nous accompagnons nos clients partout en France et en Europe. Votre projet bénéficie de notre rigueur locale au départ, pour vous assurer une installation sereine, que vous partiez pour la province ou l'étranger."
  },
  {
    question: "Proposez-vous des solutions de stockage temporaire ?",
    answer: "Si votre nouveau logement ou local n'est pas prêt, une solution de garde-meubles peut être étudiée selon le volume, la durée et les conditions de stockage nécessaires."
  },
  {
    question: "Quel est le prix d’un déménagement à Saint-Ouen-l’Aumône ?",
    answer: "Le devis dépend du volume, des accès aux deux adresses, de la distance et des prestations retenues. Pour des bureaux, les horaires d’accès et le matériel à transférer sont également pris en compte."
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
  name: "Déménagement à Saint-Ouen-l’Aumône (95310)",
  serviceType: "Service de déménagement",
  url: "https://demenagementduvexin.fr/demenagement-saint-ouen-l-aumone-95310",
  areaServed: { "@type": "City", name: "Saint-Ouen-l’Aumône" },
  provider: { "@type": "MovingCompany", name: "Déménagement du Vexin", url: "https://demenagementduvexin.fr/" },
};

const breadcrumbStructuredData = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://demenagementduvexin.fr/" },
    { "@type": "ListItem", position: 2, name: "Val-d’Oise (95)", item: "https://demenagementduvexin.fr/demenagement-val-d-oise-95" },
    { "@type": "ListItem", position: 3, name: "Saint-Ouen-l’Aumône", item: "https://demenagementduvexin.fr/demenagement-saint-ouen-l-aumone-95310" },
  ],
};

export default function SaintOuenLAumonePage() {
  return (
    <main className="bg-slate-50 min-h-screen selection:bg-[#00ad9f]/20 selection:text-[#00ad9f]">
      <script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqStructuredData) }} />
      <script id="soa-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceStructuredData) }} />
      <script id="soa-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }} />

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
            <Link href="/demenagement-val-d-oise-95" className="hover:text-white transition-colors">Val-d'Oise (95)</Link>
            <ChevronRight className="h-3 w-3 mx-3 opacity-50" />
            <span className="text-[#00ad9f]">Saint-Ouen-l'Aumône</span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-teal-300 mb-8 shadow-sm backdrop-blur-md">
              <Building2 className="h-4 w-4" />
              Expert Déménagement Tertiaire & Résidentiel
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              Votre déménagement <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ad9f] to-teal-200">
                à Saint-Ouen-l’Aumône (95310).
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-light">
              Depuis Méry-sur-Oise, Déménagement du Vexin prépare votre changement de logement ou votre transfert de bureaux à Saint-Ouen-l’Aumône. Le devis est adapté au volume, aux accès et à la formule choisie.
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
                Organiser un déménagement <br/> <u className="decoration-[#00ad9f] decoration-4 underline-offset-4">à Saint-Ouen-l’Aumône</u>.
              </h2>
              <div className="space-y-5 text-lg text-slate-500 font-light leading-relaxed">
                <p>
                  Vous préparez un transfert de bureaux aux Béthunes ou au Vert-Galant ? Précisez le nombre de postes, le mobilier à démonter, les archives, le parcours jusqu’au quai ou à l’entrée et les créneaux convenus avec le gestionnaire des locaux.
                </p>
                <p>
                  Chez <strong>Déménagement du Vexin</strong>, nous préparons chaque intervention selon les accès et le stationnement. Que vous emménagiez près de l'Abbaye de Maubuisson ou que vous transfériez vos bureaux dans la zone des Béthunes, le déroulement est défini avec vous avant le jour du déménagement.
                </p>
              </div>

              <div className="pt-6 flex items-start gap-5">
                 <div className="h-16 w-16 rounded-2xl bg-teal-50 flex items-center justify-center shrink-0 border border-teal-100">
                    <History className="h-8 w-8 text-[#00ad9f]" />
                 </div>
                 <div>
                   <h3 className="text-xl font-bold text-slate-900 mb-1">Coordonner les deux adresses</h3>
                   <p className="text-slate-500 font-light">Pour un logement, indiquez les étages, les dépendances et la remise des clés. Pour des bureaux, précisez les horaires d’accès et le matériel à transférer.</p>
                 </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-slate-100 rounded-[3rem] rotate-3 transform-gpu -z-10 transition-transform duration-700 group-hover:-rotate-1" />
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                <Image
                  src="/images/zones/demenagement-saint-ouen-l-aumone.webp"
                  alt="Équipe de déménagement professionnelle en intervention à Saint-Ouen-l'Aumône"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- WHY CHOOSE US --- */}
      <section id="why-us-soa" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
              Les points à vérifier avant votre déménagement
            </h2>
            <p className="text-lg text-slate-500 font-light">
              Des informations concrètes pour préparer les accès, le stationnement et la manutention.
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
                  alt="Déménageur protégeant du matériel professionnel et du mobilier fragile"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>

            <div className="order-1 lg:order-2 space-y-10 lg:pl-10">
              <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Une réponse à <br/> <span className="text-[#00ad9f]">chaque profil du 95310.</span>
              </h2>
              <ul className="space-y-8">
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-slate-50 border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><Briefcase className="h-7 w-7"/></div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Transfert de bureaux et sièges</h3>
                    <p className="text-slate-500 font-light leading-relaxed">Consultez nos <Link href="/demenagement-entreprise-bureau" className="font-semibold underline underline-offset-4">prestations de déménagement professionnel</Link> pour organiser le transfert du mobilier, de l’informatique et des archives.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-slate-50 border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><Home className="h-7 w-7"/></div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Maisons et appartements</h3>
                    <p className="text-slate-500 font-light leading-relaxed">Préparez l’inventaire du logement et de ses dépendances. Retrouvez les <Link href="/demenagement-particuliers" className="font-semibold underline underline-offset-4">prestations pour particuliers</Link> et les informations utiles à votre devis.</p>
                  </div>
                </li>
                <li className="flex items-start gap-6">
                  <div className="p-4 bg-slate-50 border border-slate-100 shadow-sm rounded-2xl text-[#00ad9f] shrink-0"><CheckCircle2 className="h-7 w-7"/></div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Formules de déménagement</h3>
                    <p className="text-slate-500 font-light leading-relaxed">De l'offre Économique (manutention et transport) à la prestation Clé-en-main, nous adaptons rigoureusement notre intervention à votre budget.</p>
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

      {/* --- AVIS CLIENTS --- */}
      <VerifiedTestimonialsSection />

      <LocalMovingGuide city="saintOuen" />

      {/* --- FAQ --- */}
      <section id="faq-soa" className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Questions <span className="text-[#00ad9f]">fréquentes</span>
            </h2>
            <p className="text-lg text-slate-500 font-light">Tout savoir pour préparer votre installation réussie à Saint-Ouen-l'Aumône.</p>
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
                      départ de Saint-Ouen ?
                    </span>
                 </h2>
                 <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
                    Ne laissez pas la logistique ternir votre projet. Contactez nos experts pour une visite technique et obtenez un devis gratuit, ferme et détaillé.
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
