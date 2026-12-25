const phone = "+91 7064719630";
const digits = phone.replace(/\D/g, "");
const street = "Plot 190/2972, E Canal Road, beside Shibani Enclave, Bomikhal";
const postalCode = "751010";
const openDays = ["Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const sessions = [
  { opens: "10:00", closes: "13:30" },
  { opens: "17:00", closes: "20:30" },
];

function time(value: string) {
  const [hour, minutes] = value.split(":");
  return `${Number(hour) % 12 || 12}:${minutes} ${Number(hour) >= 12 ? "PM" : "AM"}`;
}

export const clinicInfo = {
  name: "Yourdentist Dental Clinic",
  logo: "/images/yourdentist-logo.jpeg",
  visitPolicy: "Walk-ins are welcome during clinic hours. Appointments are recommended.",
  access: "Free on-site parking and free street parking are available. Steps lead to the clinic and there is no wheelchair-accessible entrance.",
  payments: "We accept cash and UPI.",
  street, postalCode,
  address: `${street}, Bhubaneswar, Odisha ${postalCode}`,
  mapUrl: "https://www.google.com/maps?cid=9814548482837352794",
  socialProfiles: {
    facebook: "https://www.facebook.com/yourdentistpro",
    instagram: "https://www.instagram.com/yourdentistpro/",
    youtube: "https://www.youtube.com/@yourdentistclinic",
  },
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=20.2858073%2C85.8612643",
  fee: 200,
  phone,
  phoneLink: `tel:+${digits}`,
  whatsapp: `https://wa.me/${digits}?text=Hi%2C%20I%20would%20like%20to%20request%20an%20appointment.`,
  email: "yourdentist27@gmail.com",
  sessions, openDays,
  days: "Tuesday–Sunday",
  hours: sessions.map(({ opens, closes }) => `${time(opens)} – ${time(closes)}`).join(" · "),
  closed: "Closed Mondays",
  copyright: "Crustsoft Solutions Pvt Ltd",
};

export const doctor = {
  name: "Dr. Arpita Dash",
  title: "Dentist",
  expertProfile: "https://www.swasthya.plus/experts/dr-arpita-dash",
  interviewUrl: "https://www.youtube.com/watch?v=rit9keG8vV0",
  image: "/images/gallery/1.jpg",
  bio: [
    "Dr. Arpita Dash sees patients at Yourdentist Dental Clinic in Bomikhal, Bhubaneswar.",
    "Bring any previous dental reports and your questions. Ask about your options, the likely number of visits and the cost before deciding on treatment.",
  ],
  specializations: ["Root canal treatment", "Braces and aligners", "Dental implants", "Crowns and bridges", "Preventive dental care"],
};

export const testimonials = [
  {
    id: 1,
    name: "Bikash Bhuyan",
    initials: "BB",
    photo: null,
    rating: 5,
    text: "The best dental clinic in town.. I had a RCT done here and I am glad it went on so effortlessly. The best part is I had undergone this w/o any pain & off course w/o any fear of those fiery instruments.. Thanks Dr.Arpita. Moreover she is very well behaved and friendly doctor unlike other rude ones. So if you are suffering from any dental problem visit this clinic without a second thought..Very much satisfied!! Appreciated the treatment. I would highly recommend everyone for this. Have a nice day guys. Cheers!!",
  },
  {
    id: 2,
    name: "Pandu D",
    initials: "PD",
    photo: "/images/user-2.jpeg",
    rating: 5,
    text: "Dr.Arpita is an excellent dentist and a thorough professional, she is very cordial and explains things carefully. Am very happy with the care and patience shown with my dental check up, filling and root canal. she took the time to thoroughly explain the procedure and answer all of questions, which made me feel confident in the root canal treatment..she does her job perfectly without any pain for us. Dr.Arpita, your dentist is the one stop for all your dental problems.",
  },
  {
    id: 3,
    name: "Amarendra Pattnaik",
    initials: "AP",
    photo: null,
    rating: 5,
    text: "I recently completed my braces orthodontic treatment with Dr. Arpita Dash, and I couldn't be more pleased with the results. Over the last 1.5 years, Dr. Dash has shown exceptional skill, professionalism, and care, making my journey to a better smile a truly pleasant one. She took the time to explain each step, easing any concerns I had and ensuring I felt confident in the process. Her dedication to achieving the best possible outcome was evident in the final results, which exceeded my expectations.",
  },
  {
    id: 4,
    name: "Arun Mohapatra",
    initials: "AM",
    photo: "/images/user-4.jpeg",
    rating: 5,
    text: "Entire Dental Treatment was excellent. Completely painless. Root canal Treatment and Crown was painless. Dr Arpita Dash explained the entire procedures very nicely and the Treatment was done painlessly. Thank you.",
  },
  {
    id: 5,
    name: "Sourav Hans",
    initials: "SH",
    photo: null,
    rating: 5,
    text: "The best dental clinic in town..! You will get the right treatment here at a reasonable price..I had a RCT done here and i was glad it went on so effortlessly. Dr.Arpita dash will assist you throughout your treatment and i must tell you she is the most experienced doctor i have ever met..she will tell you the exact treatment that you would be needing..Moreover she is very well behaved and would not let you down..So if you are suffering from any dental problem visit this clinic without a second thought..Very much satisfied!!",
  },
  {
    id: 6,
    name: "Abhisek Sahoo",
    initials: "AS",
    photo: null,
    rating: 5,
    text: "This is not the first time, but I have had root canals done twice at Your Dentist and both the time it was made as smooth as possible. Initially I was scared but Dr Arpita's assurance and finesse at work helped me power through. She talked me through the entire procedure and made sure I am comfortable. I do not have any complains after the treatment as well. The pain is gone completely and I am able to chew without any issues. I stay in Cuttack and don't mind the commute to her clinic in Bhubaneswar just for the amazing, friendly and pain-free experience. I Highly recommend her for high-class dental treatments at ease.",
  },
];

export const entrancePhotos = [
  { id: 7, caption: "Daytime", src: "/images/gallery/bomikhal-day.webp", alt: "Red Yourdentist sign and steps to the glass entrance in Bomikhal by day" },
  { id: 8, caption: "Evening", src: "/images/gallery/bomikhal-evening.webp", alt: "Illuminated Yourdentist entrance in Bomikhal in the evening" },
];

export const clinicPhotos = [
  ...entrancePhotos,
  { id: 9, src: "/images/hero-welcome.jpg", alt: "Dental chair beneath the tooth-shaped ceiling light in the treatment room" },
  { id: 10, src: doctor.image, alt: "Dr. Arpita Dash at her consultation desk" },
];

export const galleryImages = [
  ...clinicPhotos,
  { id: 1, src: "/images/gallery/Image-2.jpeg", alt: "Reception at YourDentist in Bomikhal" },
  { id: 2, src: "/images/gallery/Image-7.jpeg", alt: "Waiting area beside reception" },
  { id: 3, src: "/images/gallery/Image-11.jpeg", alt: "Dental chair and examination light" },
  { id: 4, src: "/images/gallery/Image-1.jpeg", alt: "Hallway leading to the treatment rooms" },
  { id: 5, src: "/images/gallery/Image-10.jpeg", alt: "Seating in the waiting area" },
  { id: 6, src: "/images/gallery/Image-9.jpeg", alt: "Inside a treatment room" },
];

export const serviceVideos: Record<string, string> = {
  "root-canal-treatment": "/videos/root-canal-treatment.mp4",
  "orthodontic-treatment": "/videos/orthodontic-treatment.mp4",
  "crown-and-bridge": "/videos/crown-and-bridge.mp4",
  "complete-removable-dentures": "/videos/complete-removable-dentures.mp4",
  "oral-prophylaxis": "/videos/oral-prophylaxis.mp4",
  "teeth-whitening": "/videos/aesthetic-dentistry.mp4",
  "dental-restoration": "/videos/dental-restoration.mp4",
  "aesthetic-dentistry": "/videos/aesthetic-dentistry.mp4",
  "teeth-extraction": "/videos/teeth-extraction.mp4",
  "laser-dentistry": "/videos/laser-dentistry.mp4",
  "dental-implants": "/videos/dental-implants.mp4",
};

export const achievementPhotos = [
  { id: 1, src: "/images/before-after/Achievement_1.jpeg", alt: "Crowns and Bridges treatment result at YourDentist Laser Dental Clinic Bhubaneswar", category: "Crowns and Bridges" },
  { id: 2, src: "/images/before-after/Achievement_2.jpeg", alt: "Zirconia Bridge treatment result at YourDentist Laser Dental Clinic Bhubaneswar", category: "Zirconia Bridge" },
  { id: 3, src: "/images/before-after/Achievement_3.jpeg", alt: "Dental Veneers treatment result at YourDentist Laser Dental Clinic Bhubaneswar", category: "Dental Veneers" },
  { id: 4, src: "/images/before-after/Achievement_5.jpeg", alt: "Orthodontic Treatment result at YourDentist Laser Dental Clinic Bhubaneswar", category: "Orthodontic Treatment" },
  { id: 5, src: "/images/before-after/Achievement_7.jpeg", alt: "Aligners treatment result at YourDentist Laser Dental Clinic Bhubaneswar", category: "Aligners" },
  { id: 6, src: "/images/before-after/Achievement_8.jpeg", alt: "Aesthetic Dentistry result at YourDentist Laser Dental Clinic Bhubaneswar", category: "Aesthetic Dentistry" },
  { id: 7, src: "/images/before-after/Achievement_10.jpeg", alt: "Dental Restoration result at YourDentist Laser Dental Clinic Bhubaneswar", category: "Dental Restoration" },
  { id: 8, src: "/images/before-after/Achievement_11.jpeg", alt: "Dental Crown treatment result at YourDentist Laser Dental Clinic Bhubaneswar", category: "Dental Crown" },
  { id: 9, src: "/images/before-after/Achievement_13.jpeg", alt: "Tooth Extraction result at YourDentist Laser Dental Clinic Bhubaneswar", category: "Tooth Extraction" },
  { id: 10, src: "/images/before-after/Achievement_12.jpeg", alt: "Oral Prophylaxis result at YourDentist Laser Dental Clinic Bhubaneswar", category: "Oral Prophylaxis" },
];

export const certificatePhotos = [
  { id: 1, src: "/images/achievements/To Text 12-26-2024 12.57_1.jpg", alt: "Indian Dental Conference certificate - Dr. Arpita Dash", title: "Indian Dental Conference" },
  { id: 2, src: "/images/achievements/To Text 12-26-2024 12.57_2.jpg", alt: "Dental Course - The Oral Cavity to Health and Disease certificate - Dr. Arpita Dash", title: "Dental Course - The Oral Cavity to Health and Disease" },
  { id: 3, src: "/images/achievements/To Text 12-26-2024 12.57_3.jpg", alt: "Application of Soft Tissue Diode Laser certificate - Dr. Arpita Dash", title: "Application of Soft Tissue Diode Laser" },
  { id: 4, src: "/images/achievements/To Text 12-26-2024 12.57_4.jpg", alt: "Workshop on Cast Partial Denture certificate - Dr. Arpita Dash", title: "Workshop on Cast Partial Denture" },
  { id: 5, src: "/images/achievements/To Text 12-26-2024 12.57_5.jpg", alt: "Future Dental Professional Programme certificate - Dr. Arpita Dash", title: "Future Dental Professional Programme" },
  { id: 6, src: "/images/achievements/To Text 12-26-2024 12.57_6.jpg", alt: "Training on Lasers in Dentistry certificate - Dr. Arpita Dash", title: "Training on Lasers in Dentistry" },
  { id: 7, src: "/images/achievements/To Text 12-26-2024 12.57_7.jpg", alt: "Certification for Spreading Smiles certificate - Dr. Arpita Dash", title: "Certification for Spreading Smiles" },
  { id: 8, src: "/images/achievements/To Text 12-26-2024 12.57_8.jpg", alt: "Odisha State Level Conference certificate - Dr. Arpita Dash", title: "Odisha State Level Conference" },
  { id: 9, src: "/images/achievements/To Text 12-26-2024 12.57_10.jpg", alt: "Workshop on Bollywood Smile Designing certificate - Dr. Arpita Dash", title: "Workshop on Bollywood Smile Designing" },
  { id: 10, src: "/images/achievements/To Text 12-26-2024 12.57_11.jpg", alt: "Basic Life Support and Dental Chair Emergency certificate - Dr. Arpita Dash", title: "Basic Life Support and Dental Chair Emergency" },
  { id: 11, src: "/images/achievements/To Text 12-26-2024 12.57_12.jpg", alt: "Contemporary Techniques in Direct Composite Veneer and Clinical Approach on Rubber Dam certificate - Dr. Arpita Dash", title: "Contemporary Techniques in Direct Composite Veneer and Clinical Approach on Rubber Dam" },
  { id: 12, src: "/images/achievements/To Text 12-26-2024 12.57_13.jpg", alt: "State Level Dental Conference certificate - Dr. Arpita Dash", title: "State Level Dental Conference" },
  { id: 13, src: "/images/achievements/To Text 12-26-2024 12.57_14.jpg", alt: "Delegates in the Masters of Prosthodontics certificate - Dr. Arpita Dash", title: "Delegates in the Masters of Prosthodontics" },
];

export const talkVideos = [
  {
    id: 1,
    title: "Intro Video",
    src: "/videos/intro-video.mp4",
    thumbnail: "Intro",
  },
  {
    id: 2,
    title: "Clinic Tour",
    src: "/videos/clinic-tour.mp4",
    thumbnail: "Clinic Tour",
  },
  {
    id: 3,
    title: "About Your Dentist",
    src: "/videos/about-your-dentist.mp4",
    thumbnail: "About",
  },
];

export const faqItems = [
  { question: "How much is a general dental check-up?", answer: `A general check-up with ${doctor.name} costs ₹${clinicInfo.fee}. Ask about any additional charges for investigations or treatment before proceeding.` },
  { question: "Where does Dr. Arpita Dash see patients?", answer: `${doctor.name} sees patients at ${clinicInfo.name}, ${clinicInfo.address}. The former Saheed Nagar clinic has moved to Bomikhal.` },
  { question: "Can I visit without an appointment?", answer: `${clinicInfo.visitPolicy} Call ${clinicInfo.phone} to check the wait before travelling.` },
  { question: "Is there parking and wheelchair access at the Bomikhal clinic?", answer: clinicInfo.access },
  { question: "Can I pay by UPI?", answer: clinicInfo.payments },
  { question: "Is the clinic open on Sundays?", answer: `Yes. We see patients ${clinicInfo.days}, ${clinicInfo.hours}. ${clinicInfo.closed}.` },
  { question: "How do I request a visit?", answer: `Call ${clinicInfo.phone} during clinic hours or send a WhatsApp request. Your appointment is booked once the team confirms a time.` },
  { question: "Can I ask for a visit today?", answer: "Please call during clinic hours to check availability before travelling. WhatsApp messages may not be read immediately." },
];

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Gallery", href: "/gallery/" },
  { label: "Videos", href: "/videos/" },
  { label: "Blog", href: "/blog/" },
  { label: "Contact", href: "/contact/" },
];

export const serviceList = [
  { slug: "root-canal-treatment", title: "Root Canal Treatment", icon: "Heart" },
  { slug: "orthodontic-treatment", title: "Braces and Clear Aligners", icon: "AlignCenterHorizontal" },
  { slug: "crown-and-bridge", title: "Crown and Bridge", icon: "CircleDot" },
  { slug: "complete-removable-dentures", title: "Complete & Removable Dentures", icon: "Smile" },
  { slug: "oral-prophylaxis", title: "Oral Prophylaxis", icon: "Sparkles" },
  { slug: "teeth-whitening", title: "Teeth Whitening", icon: "Sun" },
  { slug: "dental-restoration", title: "Dental Restoration", icon: "Hammer" },
  { slug: "aesthetic-dentistry", title: "Aesthetic Dentistry", icon: "Palette" },
  { slug: "teeth-extraction", title: "Teeth Extraction", icon: "Scissors" },
  { slug: "laser-dentistry", title: "Laser Dentistry", icon: "Zap" },
  { slug: "dental-implants", title: "Dental Implants", icon: "Anchor" },
  { slug: "paediatric-dentistry", title: "Paediatric Dentistry", icon: "Baby" },
];

// Curated related services per service slug (used on service detail pages).
export const serviceRelated: Record<string, string[]> = {
  "root-canal-treatment": ["laser-dentistry", "dental-restoration", "crown-and-bridge"],
  "orthodontic-treatment": ["paediatric-dentistry", "aesthetic-dentistry", "teeth-whitening"],
  "crown-and-bridge": ["root-canal-treatment", "dental-restoration", "dental-implants"],
  "complete-removable-dentures": ["dental-implants", "crown-and-bridge", "dental-restoration"],
  "oral-prophylaxis": ["teeth-whitening", "laser-dentistry", "dental-restoration"],
  "teeth-whitening": ["aesthetic-dentistry", "oral-prophylaxis", "orthodontic-treatment"],
  "dental-restoration": ["root-canal-treatment", "crown-and-bridge", "oral-prophylaxis"],
  "aesthetic-dentistry": ["teeth-whitening", "orthodontic-treatment", "dental-restoration"],
  "teeth-extraction": ["dental-implants", "root-canal-treatment", "complete-removable-dentures"],
  "laser-dentistry": ["root-canal-treatment", "oral-prophylaxis", "teeth-whitening"],
  "dental-implants": ["crown-and-bridge", "teeth-extraction", "complete-removable-dentures"],
  "paediatric-dentistry": ["orthodontic-treatment", "oral-prophylaxis", "teeth-extraction"],
};

export const youtubeVideos = [
  { id: "HbT4cvVoT6g", uploadDate: "2021-10-21", duration: "PT14M36S", sourceUrl: "https://www.swasthya.plus/video/hbt4cvvot6g", title: "Dr Arpita Dash on Tooth Pain (Causes & Prevention)", description: "Toothache is a common problem that a person has to face at some point of time in life. There can be many reasons for the pain in the teeth. How to keep teeth healthy and prevent toothache.", channel: "Swasthya Plus Odia" },
  { id: "rdRKNgcIXl8", title: "Root Canal Treatment: Everything You Need To Know", description: "Root canal treatment, also known as endodontic therapy, is a dental treatment for removing infection from inside a tooth. It can also protect the tooth from future infections.", channel: "Swasthya Sambad" },
  { id: "rit9keG8vV0", title: "Journey Of A Dental Entrepreneur | Dr. Arpita Dash", description: "The journey of a dental entrepreneur is one of passion and innovation, blending clinical expertise with business acumen to create impactful dental solutions. It's about transforming smiles while building a legacy in the healthcare industry.", channel: "Kanak News" },
  { id: "bn0CQvlkByw", uploadDate: "2021-11-01", duration: "PT3M57S", sourceUrl: "https://www.swasthya.plus/video/bn0cqvlkbyw", title: "Causes of Bad Breath", description: "Bad breath is also known as halitosis. Breath odor affects everyone at some point. Many people are worried about bad breath. Because of this, they cannot talk to anyone properly.", channel: "Swasthya Plus Odia" },
  { id: "3XkxwEy0RyA", uploadDate: "2022-01-22", duration: "PT6M55S", sourceUrl: "https://www.swasthya.plus/video/3xkxwey0rya", title: "How to Take Care of Your Child's Teeth?", description: "How can you prevent your child from getting cavities? Not caring about children's teeth can lead to problems such as cavities, tooth decay. A cavity is a hole that can grow bigger and deeper over time.", channel: "Swasthya Plus Odia" },
  { id: "uP2JkPlCHSk", title: "Food To Avoid For Better Oral Health", description: "To maintain optimal oral health through your diet, it's important to limit your intake of sweets and other foods that are doing more harm than good.", channel: "Swasthya Sambad" },
  { id: "s21u8xP4qQo", uploadDate: "2022-01-24", duration: "PT7M45S", sourceUrl: "https://www.swasthya.plus/video/s21u8xp4qqo", title: "Effects of Smoking on Teeth", description: "It is true that smoking harms our bodies, but it can also damage our teeth too. How will smoking affect gums and teeth? What happens to smokers' teeth?", channel: "Swasthya Plus Odia" },
  { id: "KyU7hVezXgU", title: "Know How Diabetes Affects Teeth And Gums", description: "A healthy mouth is important for everyone, but high blood sugar can make it harder to keep your mouth healthy. If you have diabetes, learn how you can avoid oral health problems.", channel: "Swasthya Sambad" },
  { id: "-dNjEbwcFy0", title: "Fixed Orthodontic Treatment", description: "Fixed orthodontic treatment uses braces and wires to correct teeth alignment, providing precise, long-term results for a healthier, functional, and confident smile.", channel: "Swasthya Sambad" },
  { id: "iDDZNZtGICo", uploadDate: "2021-10-11", duration: "PT2M3S", sourceUrl: "https://www.swasthya.plus/video/iddznztgico", title: "Causes of Yellow Teeth", description: "Teeth are an important part of our body. Improper tooth care may lead to various diseases in the mouth. Many people have yellow teeth for some reason. So is this a dental problem?", channel: "Swasthya Plus Odia" },
  { id: "x5mK8hHOhyI", uploadDate: "2021-11-07", duration: "PT2M28S", sourceUrl: "https://www.swasthya.plus/video/x5mk8hhohyi", title: "How to Clean Your Teeth & Mouth", description: "It is important to keep your teeth clean to avoid tooth problems. So how do you take care of your teeth?", channel: "Swasthya Plus Odia" },
  { id: "cpMFefKmEOI", title: "Tips to Maintain Healthy Teeth", description: "Teeth are an important part of our body. Improper tooth care may lead to various diseases in the mouth.", channel: "Swasthya Sambad" },
  { id: "dF2INa1Po8s", uploadDate: "2022-01-19", duration: "PT18M47S", sourceUrl: "https://www.swasthya.plus/video/df2ina1po8s", title: "Causes & Treatment of Crooked Teeth", description: "The cause and treatment of crooked teeth. Let's know more from Dr Arpita Dash, a Dental Surgeon.", channel: "Swasthya Plus Odia" },
  { id: "dKSReBHK7p8", title: "Electronic Toothbrush", description: "Gain knowledge about electronic tooth brush. What are the advantages and disadvantages of an electronic toothbrush?", channel: "Swasthya Sambad" },
  { id: "XYqNSgEzu9M", title: "Dental Treatment in Less Time", description: "Dental treatment in less time. Let's know more from Dr Arpita Dash, a Dental Surgeon.", channel: "Swasthya Sambad" },
  { id: "_lAlg-NHJvQ", title: "Sugar Causes Cavities and Destroys Your Teeth", description: "Sugar Causes Cavities and Destroys Your Teeth. Let's know more from Dr Arpita Dash, a Dental Surgeon.", channel: "Swasthya Sambad" },
  { id: "1wvWheomm7M", title: "What to eat and what not to eat for healthy teeth?", description: "What to eat and what not to eat for healthy teeth? Let's know more from Dr Arpita Dash, a Dental Surgeon.", channel: "Swasthya Plus Odia" },
  { id: "OzZHTdIWzgQ", title: "Improper teeth growth", description: "Improper teeth growth are caused by many reasons. Let's know more from Dr Arpita Dash, a Dental Surgeon.", channel: "Swasthya Sambad" },
  { id: "jzFSeADuRDc", title: "Good food for teeth", description: "Diet for healthy teeth. Let's know more from Dr Arpita Dash, a Dental Surgeon.", channel: "Swasthya Sambad" },
  { id: "YQR9c3iD4To", title: "Oral care in diabetes", description: "How to take care your oral health in diabetes. Let's know more from Dr Arpita Dash, a Dental Surgeon.", channel: "Swasthya Sambad" },
];

export const aboutUsContent = {
  title: "About Us",
  paragraphs: [
    "Our goal is to redefine your dental experience by combining advanced technology, compassionate care and a patient-first approach. We are committed to providing painless and comfortable treatments by utilising state-of-the-art equipment and laser technology, ensuring minimal discomfort and efficient procedures.",
    "Enhancing oral health and aesthetics, from restoring function with precision Root Canal Treatments to perfecting your smile through Aesthetic Dentistry and Orthodontics, we aim to bring out the best in your smile.",
    "Maintaining uncompromising sterilisation standards by adhering to rigorous sterilisation protocols, including the use of autoclaves, single-use disposable materials, and advanced disinfection practices, ensuring a safe and hygienic environment for every patient.",
  ],
};

export const achievementNarrative = "Our clinic has been dedicated to providing exceptional dental care to patients of all age groups, combining expertise, compassion, and advanced technology to create healthy and confident smiles. For our Paediatric patients, we ensure a gentle and caring approach to make their dental visits stress-free and enjoyable. As younger generations become more focused on their smiles and appearance, we have guided them with expert advice and customised treatments to enhance their confidence. For patients experiencing dental pain, we proceed with proper consultations and X-rays to determine the best course of action. For patients with missing teeth, we offer fixed or removable dentures to restore function and aesthetics. For crooked or misaligned teeth, we have provided the best orthodontic treatments to help our patients achieve a flawless smile. For patients seeking a long-term solution for missing teeth, we specialise in dental implants, providing durable and natural-looking replacements. For our geriatric patients, we specialise in full-mouth rehabilitation, restoring both function and aesthetics to ensure they enjoy a better quality of life. This journey has been one of dedication, compassion, and expertise, transforming countless smiles and lives.";

export const areasServed = [
  "Bomikhal",
  "Saheed Nagar",
  "Bapuji Nagar",
  "Nayapalli",
  "Rasulgarh",
  "Khandagiri",
  "Patia",
  "Old Town",
  "Unit-1",
  "Vani Vihar",
  "Cuttack",
  "Khordha",
];
