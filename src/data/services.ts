export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  image: string;
  features: string[];
  destinations?: string[];
}

export const services: ServiceItem[] = [
  {
    id: "family-tours",
    title: "Family Tours",
    description: "Comfortable, safe, and stress-free holiday road trips designed for parents, kids, and elders. Choose from AC sedans, Innova Crystas, or spacious Tempo Travellers.",
    icon: "Users",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
    features: ["Child & Senior Friendly Chauffeurs", "Custom Flexible Halt Stops", "Doorstep Pickup & Drop", "Spacious AC Interiors"],
    destinations: ["Ooty", "Kodaikanal", "Munnar", "Yercaud", "Mysore"]
  },
  {
    id: "wedding-transportation",
    title: "Wedding & Reception Transportation",
    description: "Flawless guest convoy logistics for marriages, betrothals, and receptions. Luxury cars for the couple and fleets of 20 to 54-seater buses to transport wedding parties punctually.",
    icon: "Heart",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    features: ["Luxury Car Options", "Convoys of 20 to 54-Seater Buses", "Dedicated Coordinator Support", "Punctual Mandapam Shuttles"],
    destinations: ["Chennai Halls", "Mahabalipuram Resorts", "Pondicherry", "Coimbatore"]
  },
  {
    id: "sabarimala-yatra",
    title: "Sabarimala Yatra",
    description: "Dedicated spiritual pilgrimage charters for Swami Ayyappan devotees. Buses and Tempo Travellers equipped with large Irumudi luggage storage and experienced ghat-road drivers.",
    icon: "Award",
    image: "/assets/Thanjavur-Image.jpg",
    features: ["Dedicated Irumudi Storage", "Audio System for Devotional Songs", "Ghat Road Driving Experts", "Kerala Interstate Permits Handled"],
    destinations: ["Sabarimala", "Erumeli", "Pamba", "Guruvayur", "Chottanikkara"]
  },
  {
    id: "temple-devotional-tours",
    title: "Temple & Devotional Tours",
    description: "Reverent and timely temple circuit packages covering South India's historic shrines, Divya Desams, and Navagraha temples with senior-citizen assistance.",
    icon: "MapPin",
    image: "/assets/1-meenakshi-amman-temple-madurai-tamil-nadu-attr-hero.jpg",
    features: ["Navagraha Circuit Route Plans", "Early Morning Darshan Drops", "Comfortable Footwear & Halt Stops", "Luggage Safety Guarantee"],
    destinations: ["Tirupati", "Madurai", "Rameswaram", "Kumbakonam", "Thanjavur", "Palani"]
  },
  {
    id: "hill-station-tours",
    title: "Hill Station Tours",
    description: "Breathtaking mountain holidays to South India's misty peaks. Smooth, steady hill climbing with verified drivers trained on hairpin bends and mountain mist.",
    icon: "Compass",
    image: "/assets/yeskay1211-hills-2836301.jpg",
    features: ["Hairpin Bend Experienced Drivers", "Strong Engine Climbing Fleet", "Panoramic Sightseeing Stops", "Warm Blanket Storage"],
    destinations: ["Ooty", "Kodaikanal", "Munnar", "Wayanad", "Valparai", "Coorg"]
  },
  {
    id: "corporate-tours",
    title: "Corporate Tours",
    description: "High-end corporate retreats, annual team outings, leadership getaways, and conference delegate transfers with clean luxury coaches and professional billing.",
    icon: "Briefcase",
    image: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=800&q=80",
    features: ["Transparent Corporate Invoicing", "WiFi & USB Charging Coaches", "Strict On-Time Schedule", "Multi-Vehicle Deployments"],
    destinations: ["Pondicherry", "Yelagiri", "Bangalore", "Mahabalipuram", "Kabini"]
  },
  {
    id: "school-college-trips",
    title: "School & College Trips",
    description: "Safe, disciplined, and fun educational tours and industrial visits (IV) for schools, colleges, and university departments with verified drivers and speed governors.",
    icon: "GraduationCap",
    image: "/images/fleet/luxury-bus-2.jpg",
    features: ["Speed Governor Fitted Fleet", "Certified Drivers with Background Checks", "Optional DJ & Music Sound Buses", "Emergency First Aid on Board"],
    destinations: ["ISRO Sriharikota", "Bangalore Tech Parks", "Cochin", "Hyderabad", "Goa"]
  },
  {
    id: "group-friends-trips",
    title: "Group & Friends Trips",
    description: "Exciting road trips with your best friends. Enjoy DJ lighting, powerful subwoofers, and pushback seats in our party coaches and Tempo Travellers.",
    icon: "Users2",
    image: "/images/fleet/dj-bus.jpg",
    features: ["DJ Lights & Atmos Sound Option", "Pushback Group Seating", "Flexible Night-Travel Schedules", "Spacious Camping Luggage Bay"],
    destinations: ["Goa", "Chikmagalur", "Wayanad", "Dandeli", "Gokarna", "Pondicherry"]
  },
  {
    id: "outstation-tours",
    title: "Outstation Tours",
    description: "Seamless long-distance travel from Chennai to anywhere across Tamil Nadu, Kerala, Karnataka, and Andhra Pradesh with verified interstate tax and permit handling.",
    icon: "Car",
    image: "/assets/128929-water-body_of_water-water_resources-watercourse-nature-3840x2160.jpg",
    features: ["Interstate Permits Pre-Arranged", "Round-Trip & Multi-Day Flexibility", "Rest Stop Freedom", "Fixed Driver Allowance Options"],
    destinations: ["Kerala", "Karnataka", "Andhra Pradesh", "Tamil Nadu Pan-State"]
  },
  {
    id: "airport-pickup-drop",
    title: "Airport Pickup & Drop",
    description: "Punctual 24/7 airport transfers to and from Chennai International Airport (MAA). Real-time flight tracking ensures your chauffeur is waiting right on time.",
    icon: "PlaneTakeoff",
    image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=800&q=80",
    features: ["Flight Tracking & Zero Delay Waiting", "Clean Sanitized Cabins", "Luggage Loading Support", "24/7 Day & Night Operations"],
    destinations: ["Chennai Airport (MAA)", "Bangalore Airport", "Tirupati Airport", "Madurai Airport"]
  },
  {
    id: "corporate-staff-transportation",
    title: "Corporate Staff Transportation",
    description: "Dedicated daily and shift employee commute services for IT parks, manufacturing hubs, and corporate offices in and around OMR, Guindy, Ambattur, and Sriperumbudur.",
    icon: "Clock",
    image: "/images/fleet/tempo-traveller-3.jpg",
    features: ["Shift Timing Punctuality", "GPS Tracked Vehicles", "Monthly Service Contracts", "Clean Sanitized Daily Fleet"],
    destinations: ["OMR IT Corridor", "Sriperumbudur Industrial Hub", "Ambattur", "Guindy"]
  },
  {
    id: "vacation-holiday-trips",
    title: "Vacation & Holiday Trips",
    description: "Tailor-made vacation travel solutions across South India's scenic coastlines, forest reserves, tea estates, and heritage towns at direct indicative tariffs.",
    icon: "Sparkles",
    image: "/assets/photo-1501785888041-af3ef285b470.avif",
    features: ["Custom Sightseeing Stopovers", "Choice of Vehicle Size & AC", "Local Driver Regional Knowledge", "Transparent Tariff Breakdown"],
    destinations: ["Munnar", "Wayanad", "Ooty", "Kodaikanal", "Kanyakumari", "Rameshwaram"]
  }
];
