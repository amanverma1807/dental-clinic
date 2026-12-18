import { createClient } from "@supabase/supabase-js";
import { CLINIC_DOCTOR_CONFIG } from "@/components/doctorAsset";
import { Treatment, DoctorProfile } from "./types";

function getPublicClient() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !supabaseKey) return null;
  return createClient(supabaseUrl, supabaseKey);
}

export const DEFAULT_TREATMENTS: Treatment[] = [
  {
    id: "1",
    title: "Painless Root Canal",
    slug: "painless-root-canal",
    benefit: "Save your natural tooth in a single 45-minute visit using computer-guided rotary endodontics and gentle numbing.",
    description: "Advanced single-sitting root canal treatment performed with digital apex locators and computerized rotary instrumentation for zero discomfort and rapid healing.",
    icon_name: "tooth",
    published: true,
    display_order: 1,
  },
  {
    id: "2",
    title: "Invisible Clear Aligners",
    slug: "invisible-clear-aligners",
    benefit: "Straighten teeth discreetly and comfortably with removable, transparent trays customized via 3D digital scans.",
    description: "Custom-fabricated clear aligners utilizing high-resolution 3D intraoral scans for predictable, comfortable alignment without visible brackets or wires.",
    icon_name: "sparkles",
    published: true,
    display_order: 2,
  },
  {
    id: "3",
    title: "Dental Implants",
    slug: "dental-implants",
    benefit: "Restore natural chewing power and permanent aesthetics with biocompatible Swiss & German titanium implants.",
    description: "Precision-placed titanium dental implants designed to fuse permanently with jawbone, restoring full masticatory function and lifelike aesthetics.",
    icon_name: "shield",
    published: true,
    display_order: 3,
  },
  {
    id: "4",
    title: "Teeth Whitening",
    slug: "teeth-whitening",
    benefit: "Brighten enamel safely up to 6 shades using gentle in-clinic cold-light technology without post-procedure sensitivity.",
    description: "Professional in-chair whitening utilizing safe cold-light LED technology to lift deep tea, coffee, and tobacco stains with zero enamel erosion.",
    icon_name: "sun",
    published: true,
    display_order: 4,
  },
  {
    id: "5",
    title: "Porcelain Veneers",
    slug: "porcelain-veneers",
    benefit: "Transform chipped, spaced, or stained teeth with handcrafted 0.3mm ultra-thin ceramic laminates.",
    description: "Micro-thin custom porcelain veneers crafted by master ceramists to correct gaps, chips, and discolorations with minimal tooth preparation.",
    icon_name: "star",
    published: true,
    display_order: 5,
  },
  {
    id: "6",
    title: "Preventive Care",
    slug: "preventive-care",
    benefit: "Ultrasonic cleaning, enamel fluoride strengthening, and friendly routine checkups for adults and children.",
    description: "Comprehensive oral prophylaxis, subgingival ultrasonic plaque removal, and topical remineralization therapy for lifelong dental wellness.",
    icon_name: "heart",
    published: true,
    display_order: 6,
  },
];

export async function getDoctorProfile(): Promise<DoctorProfile> {
  try {
    const supabase = getPublicClient();
    if (!supabase) return CLINIC_DOCTOR_CONFIG;

    const { data, error } = await supabase
      .from("site_content")
      .select("data")
      .eq("key", "clinic_doctor_config")
      .maybeSingle();

    if (error || !data?.data) {
      return CLINIC_DOCTOR_CONFIG;
    }

    return {
      ...CLINIC_DOCTOR_CONFIG,
      ...data.data,
    };
  } catch {
    return CLINIC_DOCTOR_CONFIG;
  }
}

export async function getTreatments(): Promise<Treatment[]> {
  try {
    const supabase = getPublicClient();
    if (!supabase) return DEFAULT_TREATMENTS;

    const { data, error } = await supabase
      .from("treatments")
      .select("*")
      .eq("published", true)
      .order("display_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return DEFAULT_TREATMENTS;
    }

    return data as Treatment[];
  } catch {
    return DEFAULT_TREATMENTS;
  }
}

export async function getTreatmentBySlug(slug: string): Promise<Treatment | null> {
  try {
    const supabase = getPublicClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("treatments")
        .select("*")
        .eq("slug", slug)
        .eq("published", true)
        .maybeSingle();

      if (!error && data) {
        return data as Treatment;
      }
    }

    return (
      DEFAULT_TREATMENTS.find((item) => item.slug === slug && item.published) ||
      null
    );
  } catch {
    return (
      DEFAULT_TREATMENTS.find((item) => item.slug === slug && item.published) ||
      null
    );
  }
}

export interface TreatmentProcedureContent {
  durationLabel: string;
  comfortNote: string;
  steps: { title: string; detail: string }[];
  faqs: { q: string; a: string }[];
}

const TREATMENT_CONTENT_BY_SLUG: Record<string, TreatmentProcedureContent> = {
  "painless-root-canal": {
    durationLabel: "Typically 45–60 min (single-sitting in most uncomplicated cases)",
    comfortNote: "Topical surface numbing gel applied before local anesthesia",
    steps: [
      {
        title: "Digital Radiograph & Diagnosis",
        detail:
          "Low-dose digital X-ray and vitality evaluation to map root canals accurately before starting.",
      },
      {
        title: "Gentle Topical & Local Numbing",
        detail:
          "Surface numbing gel eases discomfort before local anesthesia takes effect.",
      },
      {
        title: "Rotary Cleaning & Disinfection",
        detail:
          "Computer-guided rotary instruments and irrigants clear infected pulp tissue cleanly.",
      },
      {
        title: "Biocompatible Seal & Restoration",
        detail:
          "Canals are sealed cleanly and evaluated for a protective crown to support chewing strength.",
      },
    ],
    faqs: [
      {
        q: "Is the procedure really comfortable?",
        a: "Yes. We numb the gum surface first with topical gel and confirm complete anesthesia before beginning treatment.",
      },
      {
        q: "Can every root canal finish in a single visit?",
        a: "Most uncomplicated cases complete in one 45–60 minute visit; teeth with severe infection may require two visits for healing.",
      },
    ],
  },
  "invisible-clear-aligners": {
    durationLabel: "Custom staged plan reviewed during digital scan consultation",
    comfortNote: "Removable smooth trays with no metal brackets or wires",
    steps: [
      {
        title: "3D Digital Scan & Bite Assessment",
        detail:
          "Digital intraoral capture evaluates crowding, spacing, and bite alignment without messy putty impressions.",
      },
      {
        title: "Digital Movement Preview",
        detail:
          "Clinician walks you through expected tooth movement stages and estimated tray timeline before fabrication.",
      },
      {
        title: "Custom Aligner Fitting",
        detail:
          "Smooth, removable transparent trays fit snugly and allow normal brushing, flossing, and meals.",
      },
      {
        title: "Progress Reviews & Retention",
        detail:
          "Periodic check-ins track alignment progress, followed by clear retainers to maintain tooth position.",
      },
    ],
    faqs: [
      {
        q: "How many hours a day are clear aligners worn?",
        a: "Aligners are typically worn 20–22 hours daily and removed only for eating, drinking anything besides plain water, and brushing.",
      },
      {
        q: "Are clear aligners noticeable when speaking?",
        a: "The trays are made from clear medical-grade polymer and sit flush against your teeth, making them discreet in everyday conversation.",
      },
    ],
  },
  "dental-implants": {
    durationLabel: "45–60 min placement visit; crown placed after bone healing",
    comfortNote: "Performed under local anesthesia with strict Class-B sterilization",
    steps: [
      {
        title: "3D Imaging & Bone Evaluation",
        detail:
          "Radiographic assessment checks bone volume, sinus clearance, and exact implant angle.",
      },
      {
        title: "Guided Implant Placement",
        detail:
          "Biocompatible titanium fixture is placed gently into the jawbone under local anesthesia.",
      },
      {
        title: "Healing & Osseointegration",
        detail:
          "Over 8–12 weeks (case dependent), the bone bonds naturally around the titanium post.",
      },
      {
        title: "Custom Ceramic Crown",
        detail:
          "A shade-matched crown is attached to restore comfortable chewing and natural appearance.",
      },
    ],
    faqs: [
      {
        q: "How long do I wait for the final tooth crown?",
        a: "Typical healing takes 8–12 weeks depending on bone quality; temporary solutions can be discussed during consultation.",
      },
      {
        q: "Do implants require special cleaning?",
        a: "Brush twice daily, clean around the implant crown with floss or interdental brushes, and attend routine checkups.",
      },
    ],
  },
  "teeth-whitening": {
    durationLabel: "Approx. 45–60 min single chairside session",
    comfortNote: "Gingival barrier protection and desensitizing finish",
    steps: [
      {
        title: "Shade Assessment & Polish",
        detail:
          "Surface plaque is gently cleared and baseline enamel shade is recorded under daylight.",
      },
      {
        title: "Protective Gum Barrier",
        detail:
          "Soft tissues and gums are isolated carefully before applying the whitening gel.",
      },
      {
        title: "Cold-Light Activation",
        detail:
          "Controlled cold-light LED cycles lift deep coffee, tea, and lifestyle stains gently.",
      },
      {
        title: "Remineralizing Gel & Guidance",
        detail:
          "Enamel-soothing serum is applied at the end along with 48-hour stain-avoidance tips.",
      },
    ],
    faqs: [
      {
        q: "Will my teeth feel sensitive afterward?",
        a: "We use controlled cold-light activation and a soothing remineralization finish to keep post-visit sensitivity minimal.",
      },
      {
        q: "Does whitening work on crowns or fillings?",
        a: "Whitening brightens natural tooth enamel only; existing crowns or composite fillings remain their original shade.",
      },
    ],
  },
  "porcelain-veneers": {
    durationLabel: "Typically 2–3 visits from smile design to final bonding",
    comfortNote: "Conservative micro-thin ceramic preparation",
    steps: [
      {
        title: "Smile Analysis & Mockup",
        detail:
          "Digital photos and facial proportions guide tooth shape, length, and shade selection.",
      },
      {
        title: "Minimal Enamel Preparation",
        detail:
          "Micro-conservative surface smoothing preserves natural tooth structure whenever possible.",
      },
      {
        title: "Master Lab Ceramic Crafting",
        detail:
          "Handcrafted ultra-thin porcelain laminates match natural enamel translucency.",
      },
      {
        title: "Precision Adhesive Bonding",
        detail:
          "Each veneer is trial-fitted for bite harmony and shade before permanent bonding.",
      },
    ],
    faqs: [
      {
        q: "How much natural tooth is reduced for veneers?",
        a: "Modern ultra-thin ceramic veneers require minimal preparation (typically ~0.3–0.5mm) depending on tooth alignment.",
      },
      {
        q: "Can veneers fix small gaps and chipped edges?",
        a: "Yes. Veneers are commonly used to close minor spacing, smooth chipped edges, and mask deep intrinsic staining.",
      },
    ],
  },
  "preventive-care": {
    durationLabel: "30–45 min routine checkup & ultrasonic cleaning",
    comfortNote: "Gentle ultrasonic scaling suitable for adults and children",
    steps: [
      {
        title: "4K Intraoral Checkup",
        detail:
          "Chairside camera examination identifies early tartar buildup, gum inflammation, or tiny cavities.",
      },
      {
        title: "Ultrasonic Plaque & Tartar Removal",
        detail:
          "Fine water-cooled ultrasonic tips remove hardened deposits gently along the gumline.",
      },
      {
        title: "Stain Polishing",
        detail:
          "Smooth prophylactic polishing leaves enamel clean and less prone to quick plaque retention.",
      },
      {
        title: "Fluoride & Home Care Plan",
        detail:
          "Topical enamel strengthening and practical brushing/flossing guidance tailored to your gums.",
      },
    ],
    faqs: [
      {
        q: "How often should I schedule a dental cleaning?",
        a: "Most patients benefit from a routine checkup and cleaning every 6 months to catch small concerns early.",
      },
      {
        q: "Does ultrasonic cleaning weaken tooth enamel?",
        a: "No. Ultrasonic tips vibrate gently to break away calcified tartar without scratching or thinning healthy enamel.",
      },
    ],
  },
};

export function getTreatmentDetails(treatment: Treatment): TreatmentProcedureContent {
  if (TREATMENT_CONTENT_BY_SLUG[treatment.slug]) {
    return TREATMENT_CONTENT_BY_SLUG[treatment.slug];
  }

  return {
    durationLabel: "Consultation & personalized treatment timeline provided on visit",
    comfortNote: "Topical comfort care and European Class-B sterilization",
    steps: [
      {
        title: "Chairside Exam & 4K Imaging",
        detail:
          "Detailed clinical evaluation and visual explanation before finalizing any procedure.",
      },
      {
        title: "Comfort Preparation",
        detail:
          "Gentle numbing protocols and sterile Class-B instrument pouches opened chairside.",
      },
      {
        title: "Precision Clinical Care",
        detail:
          "Treatment delivered conservatively by our specialist dental team.",
      },
      {
        title: "Aftercare & Follow-Up",
        detail:
          "Clear recovery instructions and scheduled check-in support.",
      },
    ],
    faqs: [
      {
        q: "Will the doctor explain options and costs first?",
        a: "Yes. Every patient receives a clear visual walkthrough and written fee estimate before starting treatment.",
      },
      {
        q: "How do I book this treatment?",
        a: "Use the Book Consultation button on this page to pre-select this treatment in our quick appointment form.",
      },
    ],
  };
}
