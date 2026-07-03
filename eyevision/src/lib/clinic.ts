import consultationRoom from "@/assets/consultation-room.jpeg";
import diagnosticsRoom from "@/assets/diagnostics-room.jpeg";
import waitingLounge from "@/assets/waiting-lounge.jpeg";
import reception from "@/assets/reception.jpeg";
import surgery from "@/assets/surgery.jpeg";
import lasikMachine from "@/assets/lasik-machine.jpeg";
import drBokhari from "@/assets/dr-bokhari.jpeg";
import drTahir from "@/assets/dr-tahir.jpeg";

export const CLINIC = {
  name: "The Eye Cure",
  tagline: "Advanced eye care in the heart of Lahore",
  phone: "+92 304 5001234",
  phoneRaw: "+923045001234",
  whatsapp: "+923045001234",
  whatsappDisplay: "+92 304 5001234",
  email: "info@theeyecure.com",
  address:
    "5/77 Usman Block, New Garden Town, Lahore 54000, Pakistan",
  hours: [
    { day: "Monday – Saturday", time: "2:00 PM – 9:00 PM" },
    { day: "Sunday", time: "Closed" },
  ],
  facebook: "https://facebook.com/theeyecureclinic",
  instagram: "https://instagram.com/theeyecure",
  mapsEmbed:
    "https://www.google.com/maps?q=The+Eye+Cure+Clinic+5%2F77+Usman+Block+New+Garden+Town+Lahore&output=embed",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=The+Eye+Cure+Clinic+5%2F77+Usman+Block+New+Garden+Town+Lahore",
};

export const IMAGES = {
  consultationRoom,
  diagnosticsRoom,
  waitingLounge,
  reception,
  surgery,
  lasikMachine,
  drBokhari,
  drTahir,
};

export const SERVICES = [
  {
    slug: "comprehensive-eye-exams",
    title: "Comprehensive Eye Exams",
    short: "Thorough evaluation of vision and eye health for all ages.",
    long:
      "A complete assessment of visual acuity, eye pressure, and the front and back of the eye to detect problems early and keep your vision at its best.",
  },
  {
    slug: "refraction-test",
    title: "Refraction Test",
    short: "Accurate vision testing to determine your exact prescription.",
    long:
      "Precise measurement of refractive error using modern auto-refractors and subjective refinement to determine the correct power for glasses or contact lenses.",
  },
  {
    slug: "diagnostics",
    title: "Diagnostics",
    short: "Advanced imaging and testing to assess eye health in detail.",
    long:
      "State-of-the-art diagnostic tools including tonometry, perimetry, OCT, and fundus imaging to accurately evaluate and monitor the health of your eyes.",
  },
  {
    slug: "diagnosis-management-eye-conditions",
    title: "Diagnosis & Management of Eye Conditions",
    short: "Expert evaluation and ongoing care for a wide range of eye conditions.",
    long:
      "Accurate diagnosis and personalized treatment plans for common and complex eye conditions, with long-term monitoring to protect and preserve vision.",
  },
  {
    slug: "cataract-surgery",
    title: "Cataract Surgery",
    short: "Modern phacoemulsification with premium intraocular lens options.",
    long:
      "Restore clear vision with day-care cataract surgery performed using ultrasound phacoemulsification. Choose from monofocal, toric, and multifocal IOLs tailored to your lifestyle.",
  },
  {
    slug: "glaucoma-treatment",
    title: "Glaucoma Treatment",
    short: "Early detection and long-term management to protect your vision.",
    long:
      "Complete glaucoma work-up with tonometry, perimetry, and OCT — plus medical, laser, and surgical options for every stage of the disease.",
  },
  {
    slug: "refractive-surgery",
    title: "Refractive Surgery",
    short: "Freedom from glasses with precise, blade-free laser vision correction.",
    long:
      "Advanced LASIK, PRK, and refractive procedures for myopia, hyperopia, and astigmatism, performed on the latest excimer laser platform.",
  },
  {
    slug: "prescription-glasses-contact-lenses",
    title: "Prescription of Glasses and Contact Lenses",
    short: "Expert guidance on the right lenses and frames for your needs.",
    long:
      "Personalized recommendations on single-vision, bifocal, and progressive lenses, as well as contact lens fitting for comfort, clarity, and lifestyle fit.",
  },
];

export const TEAM = [
  {
    name: "Dr. Mohammad Hasan Bokhari",
    role: "Consultant Ophthalmologist",
    image: IMAGES.drBokhari,
    credentials: [
      "Senior Registrar — Mayo Hospital / KEMU",
      "M.B.B.S",
      "MS – Ophth (KEMU)",
      "MRCSEd Ophth (Edinburgh)",
      "FICO (U.K.)",
      "Fellow of Vitreo-Retina (KEMU)",
    ],
  },
  {
    name: "Dr. Muhammad Tahir Ghaffar",
    role: "Consultant Ophthalmologist",
    image: IMAGES.drTahir,
    credentials: [
      "Assistant Professor — Al Aleem Medical College / Gulab Devi Teaching Hospital",
      "M.B.B.S",
      "MS – Ophth (KEMU)",
      "Fellow of Vitreo-Retina (KEMU)",
    ],
  },
];

export const EQUIPMENT = [
  {
    name: "Excimer Laser Suite",
    image: IMAGES.lasikMachine,
    description:
      "State-of-the-art laser platform used for LASIK and refractive vision correction procedures.",
  },
  {
    name: "Slit Lamp Biomicroscope",
    image: IMAGES.consultationRoom,
    description:
      "High-magnification examination of the anterior segment — cornea, iris, lens, and anterior chamber.",
  },
  {
    name: "Diagnostic Imaging Suite",
    image: IMAGES.diagnosticsRoom,
    description:
      "Dedicated room housing our OCT, auto-refractor, visual field analyser, and fundus imaging systems.",
  },
  {
    name: "Operating Microscope",
    image: IMAGES.surgery,
    description:
      "Precision Carl Zeiss surgical microscope used in cataract, retinal, and micro-incision procedures.",
  },
];

export const GALLERY = [
  { src: IMAGES.reception, caption: "Reception" },
  { src: IMAGES.waitingLounge, caption: "Patient waiting lounge" },
  { src: IMAGES.consultationRoom, caption: "Consultation room" },
  { src: IMAGES.diagnosticsRoom, caption: "Diagnostics suite" },
  { src: IMAGES.lasikMachine, caption: "Refractive laser suite" },
  { src: IMAGES.surgery, caption: "Surgical theatre" },
];
