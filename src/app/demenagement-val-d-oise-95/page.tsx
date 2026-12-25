import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

// UI Components
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { TestimonialsSection } from "@/components/testimonials-section";
import { realReviews } from "@/lib/reviews-data";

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
  Trees,
  Briefcase,
  Home,
  LayoutGrid,
  Star,
  BookOpen,
  Calculator,
  Sparkles
} from "lucide-react";

// --- SEO METADATA ---
export const metadata: Metadata = {
  title: "Déménageur Val-d’Oise (95) | Devis gratuit",
  description: "Déménageurs basés à Méry-sur-Oise : déménagement de maison, d’appartement ou de bureaux à Cergy, Pontoise, Argenteuil et dans le 95. Devis gratuit.",
  alternates: {
    canonical: "https://demenagementduvexin.fr/demenagement-val-d-oise-95",
  }
};

const VAL_D_OISE_CITIES = [
  { name: "Argenteuil", link: "/demenagement-argenteuil-95100" },
  { name: "Bezons", link: "/demenagement-bezons-95870" },
  { name: "Cergy", link: "/demenagement-cergy-95000" },
  { name: "Cormeilles-en-Parisis", link: "/demenagement-cormeilles-en-parisis-95240" },
  { name: "Eaubonne", link: "/demenagement-eaubonne-95600" },
  { name: "Enghien-les-Bains", link: "/demenagement-enghien-les-bains-95880" },
  { name: "Ermont", link: "/demenagement-ermont-95120" },
  { name: "Franconville", link: "/demenagement-franconville-95130" },
  { name: "Garges-lès-Gonesse", link: "/demenagement-garges-les-gonesse-95140" },
  { name: "Goussainville", link: "/demenagement-goussainville-95190" },
  { name: "Herblay-sur-Seine", link: "/demenagement-herblay-sur-seine-95220" },
  { name: "L'Isle-Adam", link: "/demenagement-lisle-adam-95290" },
  { name: "Méry-sur-Oise", link: "/demenagement-mery-sur-oise-95540" },
  { name: "Montmorency", link: "/demenagement-montmorency-95160" },
  { name: "Pontoise", link: "/demenagement-pontoise-95300" },
  { name: "Saint-Ouen-l'Aumône", link: "/demenagement-saint-ouen-l-aumone-95310" },
  { name: "Sarcelles", link: "/demenagement-sarcelles-95200" },
  { name: "Taverny", link: "/demenagement-taverny-95150" },
  { name: "Villiers-le-Bel", link: "/demenagement-villiers-le-bel-95400" },
];

const FEATURED_VAL_D_OISE_CITIES = [
  { name: "Méry-sur-Oise", link: "/demenagement-mery-sur-oise-95540" },
  { name: "Cergy", link: "/demenagement-cergy-95000" },
  { name: "Pontoise", link: "/demenagement-pontoise-95300" },
  { name: "Argenteuil", link: "/demenagement-argenteuil-95100" },
  { name: "Sarcelles", link: "/demenagement-sarcelles-95200" },
  { name: "Enghien-les-Bains", link: "/demenagement-enghien-les-bains-95880" },
  { name: "L'Isle-Adam", link: "/demenagement-lisle-adam-95290" },
];

const WHY_US_ITEMS = [
  {
    icon: MapPin,
    title: "Équipe basée dans le 95",
    description: "Depuis Méry-sur-Oise, nous préparons les interventions dans le Vexin rural comme dans les secteurs urbains du département."
  },
  {
    icon: Users,
    title: "Organisation adaptée",
    description: "Volume, étage, ascenseur, portage et stationnement sont étudiés afin d'adapter l'équipe, le véhicule et le matériel."
  },
  {
    icon: ShieldCheck,
    title: "Protection adaptée",
    description: "Les protections et les moyens de manutention sont définis selon le mobilier, les accès et les prestations retenues au devis."
  },
  {
    icon: Star,
    title: "Devis détaillé",
    description: "Chaque proposition précise les prestations prévues afin de comparer clairement le périmètre de l'intervention."
  }
];

const FAQS = [
  {
    question: "Gérez-vous les accès difficiles dans les villages du Vexin ?",
    answer: "Les rues étroites, limitations d'accès et distances de portage doivent être signalées avant le déménagement. Le véhicule, l'équipe et les moyens de manutention sont définis après l'étude des deux adresses."
  },
  {
    question: "Intervenez-vous dans les résidences neuves de Cergy-Pontoise ?",
    answer: "Oui. Pour une résidence, nous vérifions notamment l'étage, les dimensions de l'ascenseur, les badges, le règlement des parties communes et l'emplacement possible du véhicule."
  },
  {
    question: "Proposez-vous le monte-meubles à Argenteuil ou Sarcelles ?",
    answer: "Un monte-meubles peut être proposé lorsqu'un objet ne passe pas par l'escalier ou l'ascenseur. Sa faisabilité dépend de la façade, de l'ouverture utilisable, du recul disponible et des règles de stationnement."
  },
  {
    question: "Quel est le délai pour un déménagement dans le 95 ?",
    answer: "Le devis est préparé après l'évaluation du volume, des accès et des prestations demandées. Pour disposer de davantage de choix dans les dates, anticipez votre demande autant que possible."
  }
];

export default function ValDOisePage() {
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Déménagement dans le Val-d'Oise (95)",
    serviceType: "Service de déménagement",
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Val-d'Oise",
    },
    provider: {
      "@type": "MovingCompany",
      name: "Déménagement du Vexin",
      url: "https://demenagementduvexin.fr/",
    },
    url: "https://demenagementduvexin.fr/demenagement-val-d-oise-95",
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Accueil",
        item: "https://demenagementduvexin.fr/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Déménagement Val-d'Oise (95)",
        item: "https://demenagementduvexin.fr/demenagement-val-d-oise-95",
      },
    ],
  };

  return (
    <main className="bg-slate-50 min-h-screen selection:bg-[#00ad9f]/20 selection:text-[#00ad9f]">
      <Script id="val-doise-service-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <Script id="val-doise-breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <Script id="faq-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": FAQS.map(item => ({
          "@type": "Question",
          "name": item.question,
          "acceptedAnswer": { "@type": "Answer", "text": item.answer }
        }))
      })}} />

      {/* --- HERO SECTION --- */}
      <section className="relative min-h-[70vh] flex flex-col justify-center bg-[#0b0f19] text-white pt-32 lg:pt-40 pb-20 overflow-hidden">
        <Image
          src="/images/entete-pages.webp"
          alt="Paysage du Val-d'Oise"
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
            <span className="text-[#00ad9f]">Val-d'Oise (95)</span>
          </nav>

          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-xs font-bold uppercase tracking-widest text-teal-300 mb-8 shadow-sm backdrop-blur-md">
              <Trees className="h-4 w-4" />
              Déménagement local dans le 95
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1]">
              Votre déménageur <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00ad9f] to-teal-200">
                dans le Val-d'Oise (95).
              </span>
            </h1>

            <p className="text-lg md:text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl font-light">
              Basée à Méry-sur-Oise, notre équipe prépare les déménagements de particuliers et d'entreprises à Cergy, Pontoise, Argenteuil et dans les autres communes du département.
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

      {/* --- MAILLAGE : ACCÈS DIRECTS VILLES --- */}
      <section className="py-12 bg-white border-b border-slate-100 overflow-x-auto whitespace-nowrap scrollbar-hide">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 mr-4">Villes phares :</span>
            {FEATURED_VAL_D_OISE_CITIES.map((city) => (
              <Link
                key={city.link}
                href={city.link}
                className="inline-flex items-center px-4 py-2 rounded-full bg-slate-50 border border-slate-100 text-xs font-bold text-slate-600 hover:text-primary hover:border-primary/30 transition-all"
              >
                {city.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* --- INTRO SECTION --- */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
            <div className="space-y-8 relative z-10">
              <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-tight">
                Organiser votre déménagement <br/> <u className="decoration-[#00ad9f] decoration-4 underline-offset-4">dans le Val-d’Oise</u>.
              </h2>
              <div className="space-y-5 text-lg text-slate-500 font-light leading-relaxed">
                <p>
                  Le Val-d'Oise (95) réunit des contextes très différents : appartements en centre-ville, résidences, pavillons, villages et locaux professionnels. Cette diversité impose d'évaluer précisément les accès avant de choisir les moyens nécessaires.
                </p>
                <p>
                  Pour préparer votre départ, nous vous conseillons de consulter notre <Link href="/blog/checklist-demenagement" className="text-primary font-bold hover:underline">checklist complète</Link> ou d'utiliser notre <Link href="/calculateur-volume" className="text-primary font-bold hover:underline">calculateur de volume</Link> pour une première estimation précise.
                </p>
              </div>

              <div className="pt-6 grid grid-cols-2 gap-8 border-t border-slate-100">
                 <div className="flex flex-col gap-2">
                    <span className="text-4xl font-black text-slate-900">95</span>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Val-d'Oise</span>
                 </div>
                 <div className="flex flex-col gap-2">
                    <span className="text-4xl font-black text-slate-900">3</span>
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Formules</span>
                 </div>
              </div>
            </div>

            <div className="relative group">
              <div className="absolute -inset-4 bg-slate-100 rounded-[3rem] rotate-3 transform-gpu -z-10 transition-transform duration-700 group-hover:-rotate-1" />
              <div className="relative aspect-[4/3] rounded-[2rem] overflow-hidden shadow-2xl border-4 border-white">
                <Image
                  src="/images/zones/demenagement-val-d-oise.webp"
                  alt="Équipe de déménagement professionnelle en intervention dans le 95"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-slate-50" aria-labelledby="val-doise-projects">
        <div className="container mx-auto max-w-6xl px-4 md:px-6">
          <h2 id="val-doise-projects" className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-900">Quel déménagement préparez-vous dans le 95 ?</h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">
            Que vous changiez de commune dans le Val-d’Oise ou quittiez le département, notre équipe étudie les deux adresses pour adapter le véhicule, la manutention et la formule à votre projet.
          </p>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-bold text-slate-900">Appartement ou studio</h3>
              <p className="mt-3 leading-relaxed text-slate-600">Pour un projet à Cergy-Pontoise, indiquez les étages, les dimensions de l’ascenseur et les conditions d’accès à la résidence. Précisez aussi les possibilités de stationnement à chaque adresse.</p>
              <Link href="/demenagement-cergy-95000" className="mt-4 inline-block font-semibold text-slate-900 underline underline-offset-4">Déménagement à Cergy</Link>
              <Link href="/demenagement-pontoise-95300" className="mt-2 block font-semibold text-slate-900 underline underline-offset-4">Déménagement à Pontoise</Link>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-bold text-slate-900">Maison ou pavillon</h3>
              <p className="mt-3 leading-relaxed text-slate-600">Dans les communes du Vexin et du reste du département, l’inventaire doit inclure garage, cave et jardin. Signalez les accès étroits, les portails et les meubles à démonter.</p>
              <Link href="/demenagement-particuliers" className="mt-4 inline-block font-semibold text-slate-900 underline underline-offset-4">Nos déménagements pour particuliers</Link>
            </article>
            <article className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-bold text-slate-900">Bureaux et locaux professionnels</h3>
              <p className="mt-3 leading-relaxed text-slate-600">Préparez le transfert par poste de travail, signalez le mobilier encombrant et précisez les créneaux d’accès aux locaux pour établir le planning de l’intervention.</p>
              <Link href="/demenagement-entreprise-bureau" className="mt-4 inline-block font-semibold text-slate-900 underline underline-offset-4">Nos déménagements d’entreprises</Link>
            </article>
          </div>
        </div>
      </section>

      {/* --- CRITÈRES DU DEVIS --- */}
      <section className="py-24 bg-slate-950 text-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mb-14">
            <p className="text-xs font-black uppercase tracking-[0.2em] text-teal-300 mb-4">Comprendre votre devis</p>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
              Quel prix pour un déménagement dans le Val-d’Oise ?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              Le devis dépend du volume, des deux adresses, des accès et des prestations que vous choisissez de préparer ou de confier à l’équipe. Consultez notre <Link href="/tarif-demenagement" className="font-semibold text-teal-200 underline underline-offset-4">guide des tarifs de déménagement</Link> pour comparer les propositions sur les mêmes critères.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Calculator, title: "Volume à transporter", text: "L’inventaire inclut le logement, la cave, le garage, les dépendances et les objets encombrants." },
              { icon: Building2, title: "Accès et portage", text: "Étages, ascenseur, escaliers, portail et distance entre le camion et l’entrée influencent la manutention." },
              { icon: Truck, title: "Trajet et stationnement", text: "La distance entre les adresses et les conditions de stationnement sont étudiées au départ comme à l’arrivée." },
              { icon: LayoutGrid, title: "Niveau de prestation", text: "Emballage, démontage, remontage et déballage varient selon la formule retenue dans le devis." },
            ].map((item) => (
              <article key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-7">
                <item.icon className="h-7 w-7 text-teal-300" />
                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-slate-400">{item.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button asChild className="rounded-full bg-[#00ad9f] text-white hover:bg-[#009286]">
              <Link href="/calculateur-volume">Estimer mon volume <Calculator className="ml-2 h-4 w-4" /></Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full border-slate-600 bg-transparent text-white hover:bg-white/10 hover:text-white">
              <Link href="/formules-de-demenagement">Comparer les formules <LayoutGrid className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
        </div>
      </section>

      {/* --- CITIES GRID --- */}
      <section className="py-24 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#00ad9f]/5 rounded-full blur-[100px] -z-10 pointer-events-none" />

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
            <h2 className="text-3xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
              Nos villes d'intervention dans le 95
            </h2>
            <p className="text-lg text-slate-500 font-light">
              Cliquez sur votre ville pour découvrir nos services locaux personnalisés.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 max-w-7xl mx-auto">
            {VAL_D_OISE_CITIES.sort((a,b) => a.name.localeCompare(b.name)).map((city) => (
              <Link
                href={city.link}
                key={city.name}
                className="group flex items-center justify-between bg-white h-16 px-6 border border-slate-200 hover:border-[#00ad9f] hover:shadow-lg rounded-2xl transition-all duration-300 hover:-translate-y-1"
              >
                <span className="font-bold text-slate-700 group-hover:text-[#00ad9f] transition-colors">{city.name}</span>
                <div className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center group-hover:bg-[#00ad9f]/10 transition-colors">
                  <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#00ad9f] transition-colors" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* --- AVIS CLIENTS RÉELS --- */}
      <TestimonialsSection reviews={realReviews} />

      {/* --- MAILLAGE : MAGAZINE / BLOG --- */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
                Réussir votre départ <br /> <span className="text-primary">du Val-d'Oise.</span>
              </h2>
              <p className="text-lg text-slate-500 font-light">
                Consultez nos derniers guides pour préparer vos cartons et vos démarches sereinement.
              </p>
            </div>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/blog">Voir tous nos conseils <BookOpen className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/blog/5-astuces-pour-un-demenagement-sans-stress" className="group">
              <div className="aspect-video rounded-3xl overflow-hidden mb-6 bg-slate-100 relative">
                <Image src="/images/blog/demenagement-planification.webp" alt="Conseils stress" fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">5 astuces pour un déménagement sans stress</h3>
            </Link>
            <Link href="/blog/le-guide-ultime-pour-emballer-vos-objets-fragiles" className="group">
              <div className="aspect-video rounded-3xl overflow-hidden mb-6 bg-slate-100 relative">
                <Image src="/images/blog/emballage-objets-fragiles.webp" alt="Emballage fragile" fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">Le guide ultime pour vos objets fragiles</h3>
            </Link>
            <Link href="/blog/comment-choisir-la-bonne-formule-de-demenagement" className="group">
              <div className="aspect-video rounded-3xl overflow-hidden mb-6 bg-slate-100 relative">
                <Image src="/images/blog/formules-demenagement.webp" alt="Formules" fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 group-hover:text-primary transition-colors">Bien choisir sa formule de service</h3>
            </Link>
          </div>
        </div>
      </section>

      {/* --- FAQ VISIBLE, ALIGNÉE AVEC LE BALISAGE --- */}
      <section className="py-24 bg-slate-50" aria-labelledby="faq-val-doise-title">
        <div className="container mx-auto max-w-4xl px-4 md:px-6">
          <div className="text-center mb-14">
            <h2 id="faq-val-doise-title" className="text-3xl md:text-5xl font-extrabold tracking-tight text-slate-900">
              Questions sur le déménagement dans le 95
            </h2>
            <p className="mt-4 text-lg text-slate-500">Les points à vérifier avant de demander ou de comparer un devis.</p>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            {FAQS.map((item, index) => (
              <AccordionItem key={item.question} value={`val-doise-${index}`} className="rounded-2xl border border-slate-200 bg-white px-6">
                <AccordionTrigger className="text-left text-lg font-bold text-slate-900 hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-slate-600">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* --- GRAND CTA FINAL --- */}
      <section className="py-24 bg-[#0f172a] text-white rounded-[4rem] mx-4 md:mx-8 mb-12 overflow-hidden relative isolate">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#00ad9f]/20 rounded-full blur-[120px] -z-10 translate-x-1/3 -translate-y-1/3" />
         <div className="container mx-auto px-4 md:px-6 text-center py-12">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8">
              Prêt pour votre <span className="text-primary">devis gratuit ?</span>
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto font-light leading-relaxed mb-12">
              Contactez nos experts du Val-d'Oise pour une étude technique personnalisée de votre projet.
            </p>
            <div className="flex justify-center gap-6">
              <Button size="lg" className="rounded-full h-16 px-10 text-lg font-bold bg-[#00ad9f] text-white hover:bg-[#009286] transition-all" asChild>
                <Link href="/demande-devis">Démarrer mon étude <ArrowRight className="ml-2 h-5 w-5" /></Link>
              </Button>
            </div>
         </div>
      </section>
    </main>
  );
}
