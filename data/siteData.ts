import { Article } from "@/lib/types";

export const products = [
  {
    n: "01",
    group: "PARKS",
    slug: "parks",
    img: "/assets/products/parks.jpg",
    vid: "https://d8j0ntlcm91z4.cloudfront.net/user_31Eohx9DoAzMOgf4iqqRCsDSGOA/hf_20261117_111134_77338fe6-56a5-4786-8352-3a1e5cf221f6.mp4",
    name: "Parks and Terminals",
    line: "Ticketing, payment and records for a park or terminal, end to end.",
    alt: "Commuters tapping cards at the gates of a modern Lagos bus terminal",
  },
  {
    n: "02",
    group: "CAMPUSES",
    slug: "campus",
    img: "/assets/products/campus.jpg",
    vid: "https://d8j0ntlcm91z4.cloudfront.net/user_31Eohx9DoAzMOgf4iqqRCsDSGOA/hf_20261117_111138_9dbe9e64-8c80-4963-b6f1-79a37cba747a.mp4",
    name: "Campus Commute",
    line: "Shuttles timed around lectures, with rider cards and no cash at the gate.",
    alt: "A white campus shuttle on a university loop road",
  },
  {
    n: "03",
    group: "SCHOOLS",
    slug: "school",
    img: "/assets/products/school.jpg",
    vid: "https://d8j0ntlcm91z4.cloudfront.net/user_31Eohx9DoAzMOgf4iqqRCsDSGOA/hf_20261117_111143_4464ca11-d01a-4141-be53-29017eeb628e.mp4",
    name: "School Run",
    line: "Scheduled school buses, with trip records the school and parents can see.",
    alt: "Pupils boarding a school bus",
  },
  {
    n: "04",
    group: "COMPANIES",
    slug: "staff",
    img: "/assets/products/staff.jpg",
    vid: "https://d8j0ntlcm91z4.cloudfront.net/user_31Eohx9DoAzMOgf4iqqRCsDSGOA/hf_20261117_111452_4611dc38-c76a-49dd-adba-55774e217bf4.mp4",
    name: "Staff Bus Solution",
    line: "Scheduled staff buses, with a clear record of every trip and its cost.",
    alt: "Staff stepping off white buses",
  },
  {
    n: "05",
    group: "RIDERS",
    slug: "rideshare",
    img: "/assets/products/rideshare.jpg",
    vid: "https://d8j0ntlcm91z4.cloudfront.net/user_31Eohx9DoAzMOgf4iqqRCsDSGOA/hf_20261117_111455_e38e62f8-3a7b-43c2-841f-81a124b73687.mp4",
    name: "Ride Share",
    line: "Schedule the daily commute, pay cashless, earn points toward free rides.",
    alt: "A white minibus on a Lagos expressway",
  },
  {
    n: "06",
    group: "CITIES",
    slug: "interstate",
    img: "/assets/products/interstate.jpg",
    vid: "https://d8j0ntlcm91z4.cloudfront.net/user_31Eohx9DoAzMOgf4iqqRCsDSGOA/hf_20261117_111919_2e652358-f5f5-4c73-89cc-28424072adb7.mp4",
    name: "Interstate Travel",
    line: "Book seats between cities ahead, pay cashless, see every booking.",
    alt: "A white intercity coach on a Nigerian highway",
  },
];

export const hubs = [
  { city: "Lagos", country: "Nigeria" },
  { city: "Abuja", country: "Nigeria" },
  { city: "Accra", country: "Ghana" },
  { city: "Nairobi", country: "Kenya" },
  { city: "Kampala", country: "Uganda" },
  { city: "Toronto", country: "Canada · HQ" },
];

export const logos = [
  "/assets/logo/Companies.png",
  "/assets/logo/parternlogo.png",
  "/assets/logo/Companies7.png",
  "/assets/logo/truenorth.png",
  "/assets/logo/Companies2.png",
  "/assets/logo/CompaniesTrustUsQuantumDynamics.png",
  "/assets/logo/Companiesthattrustus.png",
  "/assets/logo/nssf.png",
  "/assets/logo/CompaniesTrust5.png",
  "/assets/logo/GopelPillarsChurch.png",
  "/assets/logo/MTN.png",
  "/assets/logo/BrightSparks.png",
  "/assets/logo/RBS.png",
  "/assets/logo/EleveationChurch.png",
  "/assets/logo/liberty1.png",
  "/assets/logo/LagosBusinessSchool1.png",
  "/assets/logo/CompaniesTrust4.png",
  "/assets/logo/Kingmakers1.png",
  "/assets/logo/kere.png",
  "/assets/logo/investmentreview.png",
  "/assets/logo/intercar.png",
  "/assets/logo/CompaniesTrustUs1.png",
  "/assets/logo/CompaniesTrust3.png",
  "/assets/logo/eagc2.png",
  "/assets/logo/CompaniesTrustDalberg.png",
  "/assets/logo/cu-logo.png",
  "/assets/logo/CompaniesTrust1.png",
  "/assets/logo/Companiestrust.png",
  "/assets/logo/jereimah.png",
  "/assets/logo/LBS-Logo.png"
];

export const ARTICLES: Article[] = [
  {
    id: '1',
    category: 'Blog',
    eyebrow: 'FEATURED · STORY',
    date: '5 Aug 2026',
    title: 'Live at CMS T&M: how TMO took a motor park from paper to platform',
    excerpt:
      'On the CMS–Ajah corridor, the Treepz platform now runs ticketing, cashless fares and trip records for CMS T&M — delivered as TMO.',
    imageUrl:'/assets/site/proof-andy.png',
    ctaLabel: 'Read the story',
    featured: true,
    more:[
      {
        content:"CMS T&M runs one of the busiest corridors in Lagos, between CMS and Ajah. Until this year, most of the operation ran the way most parks in the city still run: cash at the gate, paper ledgers in the office, and a lot of trust in between.",
      },
       {
        content:"TMO is the name of the deployment Treepz built for CMS T&M’s parks and terminals. It puts ticketing, cashless payment and trip records on one system, so every departure, every fare and every driver’s day leaves a record.",
      },
       {
        caption:"Launch day",
        content:"The launch brought drivers, riders, park officials and the Treepz team together at the park. Andy Akhigbe, MD/CEO of CMS T&M, spoke to drivers and riders about what the change means for them: clearer earnings for drivers, no cash needed for riders, and a full picture of the operation for the business.",
        highlight:"Every trip, every fare, every bus — in one place."
      },
       {
        caption:"What changed",
        content:"Riders now pay cashless. Drivers can see what they earned. And for the first time, CMS T&M can see trips, passengers and fares live, by bus and by route, instead of reconciling paper at the end of the day.",
      },
       {
        content:"In the weeks after launch, the operation reported more daily riders, around 180 buses on the platform and thousands of rider cards issued — numbers the park could not have counted reliably before.",
      }, 
      {
        caption:"Why records matter",
        content:"A recorded trip history is more than a report. It is the proof of real earnings and real demand that operators need when they talk to banks and financiers about growing their fleets. TMO gives CMS T&M that history, trip by trip.",
      },
    ],
    external:{
      link:"https://techcabal.com/2023/05/04/treepz-pivot-to-car-sharing/",
      text:`<span>
                Read the original coverage at 
             <strong className="font-semibold text-[#8A660F]">TechCabal</strong>
            </span>`
    }
  },
  {
    id: '2',
    category: 'Newsroom',
    eyebrow: 'NEWSROOM',
    date: '1 Aug 2025',
    title: 'Treepz opens its North American headquarters in Canada',
    excerpt:'Treepz launched Canadian operations at Brampton City Hall, with a two-year partnership with the University of Toronto–supported African Impact Initiative as its first client.',
    imageUrl:'/assets/products/interstate.jpg',
    ctaLabel: 'Read the story',
    more:[
      {
        content:"Treepz took its first step into North America in August 2025, launching Canadian operations at Brampton City Hall during National Black Business Month.",
      },
       {
        content:"Mayor Patrick Brown welcomed the founders, board members and team, and described corporate mobility as part of the wider global logistics conversation.",
      },
       {
        caption:"A first client from day one",
        content:"Treepz Canada began with a two-year partnership with the African Impact Initiative, supported by the University of Toronto. It is the company’s first client relationship in the Canadian market.",
      },
       {
        content:"Canada now anchors Treepz's North American corporate travel and mobility work, alongside its operations across West and East Africa.",
      }
    ],
    external:{
      text:`<span>
                Read the original coverage at 
             <strong className="font-semibold text-[#8A660F]">Invest Brampton</strong>
            </span>`,
      link:"https://investbrampton.ca/treepz-launches-north-american-headquarters-in-brampton-expanding-its-footprint-into-the-canadian-market/"
    }
  }
]