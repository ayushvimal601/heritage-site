
const MONUMENTS = [
  {
    id: "taj-mahal",
    name: "Taj Mahal",
    location: "Agra, Uttar Pradesh",
    popular: true,
    description:
      "An ivory-white marble mausoleum built by Shah Jahan in memory of Mumtaz Mahal — India's most iconic symbol of eternal love.",
    image:
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=900&q=80",
    capacity: 500,
  },
  {
    id: "red-fort",
    name: "Red Fort",
    location: "Delhi",
    popular: true,
    description:
      "A 17th-century Mughal fortress of red sandstone that once housed the seat of imperial power for over 200 years.",
    image: "./image/red-fort.jpg",
    capacity: 400,
  },
  {
    id: "hawa-mahal",
    name: "Hawa Mahal",
    location: "Jaipur, Rajasthan",
    popular: true,
    description:
      "The 'Palace of Winds' — a honeycomb facade of 953 sandstone jharokhas built for royal women to view street life unseen.",
    image: "./image/hawa-mahal1.jpg",
    capacity: 350,
  },
  {
    id: "qutub-minar",
    name: "Qutub Minar",
    location: "Delhi",
    popular: true,
    description:
      "A 73-metre victory tower of fluted red sandstone and marble, the tallest brick minaret in the world.",
    image: "./image/qutub-minar.jpg",
    capacity: 300,
  },
  {
    id: "mysore-palace",
    name: "Mysore Palace",
    location: "Mysore, Karnataka",
    popular: true,
    description:
      "A dazzling Indo-Saracenic palace lit by nearly 100,000 bulbs every Sunday evening — the heart of the Wadiyar dynasty.",
    image: "./image/mysore-palace.jpg",
    capacity: 450,
  },
  {
    id: "golden-temple",
    name: "Golden Temple",
    location: "Amritsar, Punjab",
    popular: true,
    description:
      "Sri Harmandir Sahib — a shimmering gold-leafed shrine at the centre of a sacred pool, open to all faiths, day and night.",
    image: "./image/golden-temple.jpg",
    capacity: 600,
  },

  
  {
    id: "hampi",
    name: "Hampi",
    location: "Karnataka",
    popular: false,
    description:
      "The boulder-strewn ruins of the Vijayanagara Empire — stone chariots, temple spires and bazaars frozen in time.",
    image: "./image/hampi.jpg",
    capacity: 200,
  },
  {
    id: "chand-baori",
    name: "Chand Baori",
    location: "Abhaneri, Rajasthan",
    popular: false,
    description:
      "A dizzying 13-storey stepwell of over 3,500 symmetrical steps descending into the earth — one of India's best-kept secrets.",
    image: "./image/chand-baori.jpg",
    capacity: 150,
  },
  {
    id: "rani-ki-vav",
    name: "Rani ki Vav",
    location: "Patan, Gujarat",
    popular: false,
    description:
      "An 11th-century stepwell built as an inverted temple, its walls carved with over 500 intricate sculptures.",
    image:
      "./image/rani-ki-vav.jpg",
    capacity: 180,
  },
  {
    id: "champaner",
    name: "Champaner-Pavagadh",
    location: "Gujarat",
    popular: false,
    description:
      "A rare unaltered Islamic pre-Mughal city — mosques, tombs and a hilltop fort untouched by later renovation.",
    image:
      "./image/champaner.jpg",
    capacity: 160,
  },
  {
    id: "mandu",
    name: "Mandu",
    location: "Madhya Pradesh",
    popular: false,
    description:
      "A monsoon citadel of palaces and pavilions perched on a plateau, still echoing with tales of Baz Bahadur and Rani Roopmati.",
    image: "./image/mandu.jpg",
    capacity: 170,
  },
  {
    id: "chettinad",
    name: "Chettinad Mansions",
    location: "Tamil Nadu",
    popular: false,
    description:
      "Grand merchant mansions inlaid with Athangudi tiles, Burma teak and Italian marble, scattered across quiet villages.",
    image: "./image/chettinad.jpg",
    capacity: 140,
  },
];


const REVIEWS = [
  { name: "Ananya R.", 
     monument: "Hampi",
     rating: 5,
     quote: "Honestly one of the best trips I've taken in years. We spent almost two full days wandering between the boulders and temple ruins, and there was barely another soul around most mornings. Booking the slot in advance made everything so much smoother than I expected." },
  { name: "Vikram S.",
     monument: "Chand Baori",
     rating: 5,
     quote: "I'd seen photos online but nothing prepares you for standing at the top and looking down. The symmetry is almost dizzying. We booked a guide through the site and he pointed out details in the carvings we would have completely missed on our own." },
  { name: "Priya M.",
     monument: "Rani ki Vav",
     rating: 4,
     quote: "A genuinely underrated place. The stepwell is enormous and every single wall has something carved into it worth stopping for. It did get a little crowded by midday, so I'd recommend booking an early morning slot if you can." },
  { name: "Farhan K.",
     monument: "Champaner-Pavagadh",
     rating: 5,
     quote: "This trip completely changed how I think about Indian architecture. It felt less like a tourist stop and more like stepping into a city that time simply paused. The hilltop fort view at sunset alone made the whole day worth it." },
  { name: "Ishita D.", 
    monument: "Mandu",
   rating: 4,
   quote: "We went during a light monsoon and it turned out to be perfect timing — the mist rolling over the old palaces gave the whole place an eerie, beautiful quality. Quiet, green, and full of stories our guide clearly loved telling." },
  { name: "Rohan T.",
     monument: "Chettinad Mansions",
     rating: 5,
     quote: "As someone who works in design, I could have spent the entire day just looking at the tilework and the old teak doors. Every mansion felt different from the last. Booking ahead meant we didn't have to rush through any of it." },
  { name: "Meera N.",
     monument: "Hampi",
     rating: 5,
     quote: "Rented a bicycle on our second day and just rode between the ruins with no fixed plan. Ended up finding a few smaller temples that weren't even in our guidebook. This is the kind of trip you keep thinking about months later." },
  { name: "Aditya B.",
     monument: "Chand Baori",
     rating: 4,
     quote: "Go early morning if you possibly can — the light hits the stepwell walls in a way that's hard to describe. It was a bit of a detour from our main route but I'm really glad we made the time for it." }
 
];
