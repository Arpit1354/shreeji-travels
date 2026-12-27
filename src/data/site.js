import { business } from "./business.js";
export const tel = "+" + business.whatsappNumber;
export const chat = "https://wa.me/" + business.whatsappNumber + "?text=";
export const pages = {
  "/": [
    "Home",
    "22-Seater Tempo Traveller Rental in Chandigarh & Baddi",
    "Travel together in a 22-seater AC Force Traveller from Chandigarh, Tricity or Baddi. Request a quote for family trips, group tours and outstation travel.",
  ],
  "/our-vehicle": [
    "Our Vehicle",
    "Meet the 22-seater AC Force Traveller",
    "Look inside the cabin, see the exterior and plan seating and luggage for your group before requesting a quote.",
  ],
  "/services": [
    "Services",
    "Group travel services",
    "From airport pickups to wedding transport, find the details to share for a tailored journey from Tricity or Baddi.",
  ],
  "/destinations": [
    "Destinations",
    "Road trips across India",
    "Explore mountain roads, temple towns and Rajasthan by AC Traveller. Choose a route to start your enquiry.",
  ],
  "/about": [
    "About Us",
    "About Shreeji Travels",
    "Meet the local travel provider connecting groups in Chandigarh, Tricity and Baddi with destinations across India.",
  ],
  "/contact": [
    "Contact",
    "Talk to Shreeji Travels",
    "Call, email or send your itinerary on WhatsApp to check dates, discuss pickup points and request a rental quote.",
  ],
  "/tempo-traveller-rental-chandigarh": [
    "Chandigarh",
    "Tempo Traveller rental in Chandigarh",
    "Plan a 22-seater AC trip from Chandigarh or Tricity for a family holiday, airport transfer or corporate outing.",
  ],
  "/tempo-traveller-rental-baddi": [
    "Baddi",
    "Tempo Traveller rental in Baddi",
    "Shreeji Travels offers 22-seater AC Force Traveller hire from Baddi, Himachal Pradesh. Request a quote for a family trip, pilgrimage or team outing.",
  ],
  "/privacy": [
    "Privacy",
    "Enquiry privacy",
    "How your itinerary and contact information are used when you open a WhatsApp enquiry.",
  ],
  "/terms": [
    "Terms",
    "Enquiry and booking terms",
    "What to confirm with Shreeji Travels about availability, charges and changes before your journey.",
  ],
  "/404": [
    "404",
    "This road ends here",
    "We could not find that page. Return home to start planning your trip.",
  ],
};
export const paths = Object.keys(pages);
export const routes = [
  [
    "ladakh",
    "Ladakh",
    "Snow-lined passes and wide valleys. Ask about seasonal road access.",
    ["Manali", "Shimla", "Leh", "Kashmir"],
  ],
  [
    "jaipur",
    "Jaipur",
    "Start with the Pink City and build a Rajasthan itinerary.",
    ["Jaisalmer", "Jodhpur", "Udaipur"],
  ],
  [
    "kedarnath",
    "Char Dham",
    "Plan road transfers around the four shrines and onward connections.",
    ["Kedarnath", "Badrinath", "Gangotri", "Yamunotri"],
  ],
  [
    "temple",
    "Haridwar",
    "Plan your arrival around a riverside evening or a temple visit.",
    ["Vrindavan", "Ayodhya", "Amritsar", "Mathura"],
  ],
];
export const services = [
  [
    "Family & personal trips",
    "Set the pace for your family with meal breaks and a pickup close to home.",
  ],
  [
    "Group tours",
    "Bring friends together at one meeting point or ask about collecting smaller groups along the route.",
  ],
  [
    "Corporate travel",
    "For a team offsite, share your reporting time, venue and last session of the day.",
  ],
  [
    "Pilgrimages",
    "Share darshan timings and any walking limits so you can discuss suitable drop points.",
  ],
  [
    "Weddings & events",
    "List hotel pickups, ceremony times and the last return from the venue.",
  ],
  [
    "Long-distance journeys",
    "For a multi-day tour, list overnight stops in order and where the journey should end.",
  ],
  [
    "Airport transfers",
    "Include your flight number, terminal and suitcase count when requesting a pickup or drop.",
  ],
  [
    "School & college trips",
    "Count accompanying staff in your group and confirm access with the destination.",
  ],
];
export const steps = [
  [
    "Share your plans",
    "Tell us where, when and how many people are travelling.",
  ],
  [
    "Get a personal quote",
    "Review the route, price and inclusions directly with us.",
  ],
  [
    "Confirm your journey",
    "Agree on pickup details and booking terms with Shreeji Travels.",
  ],
];
export const faq = [
  [
    "How do I book a 22-seater Tempo Traveller?",
    "Send the trip form through WhatsApp or call us. Confirm availability and terms directly before treating the journey as booked.",
  ],
  [
    "Where can our group board?",
    "We arrange pickups in Chandigarh, Tricity and Baddi. Share a landmark to check the exact meeting point.",
  ],
  [
    "Do you offer outstation trips?",
    "Yes, we take enquiries for travel across India. Each route and date needs confirmation.",
  ],
  [
    "Can we request a round trip?",
    "Choose round trip and enter your return date. For several stops, choose multi-day tour and include your itinerary.",
  ],
  [
    "Can families and corporate groups travel together?",
    "We serve both family and corporate groups. Count everyone travelling when checking the 22-seat limit.",
  ],
  [
    "How much does a rental cost?",
    "Request a quote with your route, dates, stops and passenger count. Ask how distance and trip duration affect your total.",
  ],
  [
    "How much luggage can we carry?",
    "Tell us the number and size of your bags. Confirm space for large items before booking.",
  ],
  [
    "Are tolls or other charges included?",
    "Ask about tolls, parking, permits and driver expenses, along with payment, cancellation and change terms, before confirming.",
  ],
];

export const track = (name) =>
  window.dispatchEvent(new CustomEvent("shreeji:event", { detail: name }));
export const url = (p) => (p === "/" ? p : p + "/");
