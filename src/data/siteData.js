// Edit your details here. The whole website reads from this file.
export const site = {
  name: "Baby's Villa",
  location: "Munnar, Kerala",
  headline: "Escape to the Beauty of Munnar",
  // PLEASE CONFIRM these (taken from the Kerala Tourism listing)
  phoneDisplay: "+91 95265 42783",
  whatsappNumber: "919526542783", // 91 + number, no + or spaces
  email: "babysvilla88@gmail.com",
  address: "Baby's Villa, Kunchithanny, Munnar, Idukki, Kerala, India",
  topLinks: [
    { label: "Location", href: "#location" },
    { label: "Reviews", href: "#reviews" },
  ],
  nav: [
    { label: "Home", href: "#home" },
    { label: "Welcome", href: "#welcome" },
    { label: "Our Property", href: "#property" },
    { label: "Rooms", href: "#rooms" },
    { label: "Experiences", href: "#experiences" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],
}

export const slides = [
  { image: "/images/hero-1.jpg", subtitle: "A peaceful family homestay in the hills" },
  { image: "/images/hero-2.jpg", subtitle: "Mountain views from your balcony" },
  { image: "/images/hero-3.jpg", subtitle: "Slow mornings, warm hospitality" },
]

export const welcome = {
  bannerImage: "/images/munnar-hills.jpg",
  bannerTitle: "Discover Munnar",
  bannerText:
    "Munnar is known for its rolling tea estates, cool mountain air and misty viewpoints. Baby's Villa is a quiet base from which to enjoy all of it, at your own pace.",
  propertyImage: "/images/property.jpg",
  propertyKicker: "Discover the charm of",
  propertyTitle: "Baby's Villa",
  propertySuffix: "in Munnar",
   propertyParagraphs: [
    "Experience the beauty of nature and the warmth of homely hospitality at Baby's Villa, nestled in the heart of Munnar's lush green landscape. Surrounded by sprawling cardamom plantations, along with pepper, coffee, nutmeg and cocoa gardens, our family homestay offers a truly peaceful escape.",
    "Enjoy the soothing sounds of the beautiful river flowing beside the property, wake up to breathtaking sunrise views from your common patio, and immerse yourself in nature with exciting trekking experiences through the surrounding plantations.",
    "With spacious family rooms, private bathrooms, scenic balconies and stunning mountain views, Baby's Villa is the perfect destination to relax, explore and create unforgettable memories in the heart of Munnar.",
  ],
}

// ROOMS - EDIT THESE. Only "Family Room" facilities are from public listings.
// The other two are placeholders: rename or delete them.
export const rooms = [
  {
    id: "family-room",
    name: "Family Room",
    tagline: "Mountain views from your own balcony",
    image: "/images/room-1.jpg",
    guests: "",
    facilities: ["Private bathroom", "Balcony", "Mountain view", "Free toiletries"],
  },
  {
    id: "room-2",
    name: "Your Room Name 2",
    tagline: "Add a short line about this room",
    image: "/images/room-2.jpg",
    guests: "",
    facilities: [],
  },
  {
    id: "room-3",
    name: "Your Room Name 3",
    tagline: "Add a short line about this room",
    image: "/images/room-3.jpg",
    guests: "",
    facilities: [],
  },
]

// Icons available: mountain, balcony, bath, trek, jeep, river, campfire, sparkles
// Each tile can have one or many photos. Only list photos that exist in public/images.
export const facilitiesIntro =
  "Wake up to the sound of the river, walk through cardamom plantations, gather around an evening campfire and return to a comfortable room."
export const facilities = [
  {
    title: "Cardamom Plantation Trek",
    icon: "trek",
    images: ["/images/experience-trek-1.jpg", "/images/experience-trek-2.jpg"],
  },
  {
    title: "Jeep Trekking",
    icon: "jeep",
    images: ["/images/experience-jeep-1.jpg", "/images/experience-jeep-2.jpg"],
  },
  { title: "Campfire", icon: "campfire", images: ["/images/campfire-1.jpg", "/images/campfire-2.jpg"] },
  { title: "The River", icon: "river", images: ["/images/experience-river.jpg"] },
  { title: "Common Patio", icon: "balcony", images: ["/images/facility-2.jpg"] },
  { title: "Private Bathroom", icon: "bath", images: ["/images/facility-3.jpg"] },
  {
    title: "Mountain Views",
    icon: "mountain",
    images: ["/images/mountain-1.jpg", "/images/mountain-2.jpg", "/images/mountain-3.jpg"],
  },
]
export function whatsappLink(message = "Hello Baby's Villa, I would like to enquire about a stay.") {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}
// ---------- WHY CHOOSE ----------
export const whyChoose = [
  { icon: "heart", title: "Homely Hospitality", text: "A family-run homestay where you are welcomed like part of the family." },
  { icon: "bed", title: "Comfortable Family Rooms", text: "Spacious rooms with private bathrooms, scenic balconies and mountain views." },
  { icon: "leaf", title: "Surrounded by Nature", text: "Cardamom, pepper, coffee, nutmeg and cocoa plantations, with a river flowing beside the property." },
  { icon: "trek", title: "Real Munnar Experiences", text: "Plantation treks and jeep trekking, right from your doorstep." },
]

// ---------- GALLERY ----------
// Only list photos that exist in public/images. Add more any time.
const manualGallery = [
  { src: "/images/munnar-hills.jpg", alt: "Misty hills of Munnar, Kerala" },
]
// Every photo dropped into src/assets/gallery appears here automatically.
const autoFiles = import.meta.glob('../assets/gallery/*.{jpg,jpeg,png,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
})
const autoGallery = Object.entries(autoFiles)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, url], i) => ({ src: url, alt: `Baby's Villa, Munnar - photo ${i + 1}` }))

export const gallery = [...manualGallery, ...autoGallery]

// ---------- REVIEWS ----------
// Add ONLY real reviews from your guests (with their permission).
// While this list is empty, the Reviews section stays hidden.
// Example:
// { name: "Guest name", place: "City, optional", text: "Their real words here." },
export const reviews = [
  { name: "Chandru", place: "India", source: "Booking.com", text: "A wonderful and comfortable family stay with excellent hospitality and beautiful surroundings. Highly recommended! ❤️ The peaceful location, clean and spacious rooms, beautiful surroundings, and excellent hospitality. The property was very comfortable for a family stay, and we felt welcomed throughout our visit. A perfect place to relax and enjoy the beauty of Munnar. ❤️" },
  { name: "Balajee", place: "India", source: "Booking.com", text: "We booked a one-day stay at Baby’s Villa in Munnar, and we had a wonderful experience! The villa is very conveniently located, close to all the major tourist attractions and restaurants. The owner, Sibin Mathew, is incredibly kind, friendly and helpful. Our check-in time was 2 PM, but he understood our situation and arranged a room for us immediately, followed by another room within an hour. He kept checking on us to make sure everything was comfortable and that we were doing well. The rooms were neat and well-maintained, with all the necessary amenities, including a TV, Wi-Fi, water heater, kettle and balcony. The mountain view outside was beautiful, and it was lovely to sit and relax in the evening. Tea and coffee were also provided whenever we needed them. Sibin also helped arrange a cab for our one-day Munnar sightseeing trip. The driver was calm, kind and very helpful. He took us to all the places included in the package, and the trip went smoothly and ended on a very happy note. We also wanted to extend our stay by another day, even though availability was limited at that time. Sibin went out of his way to help us arrange the extension, which we truly appreciated. Overall, we had a very pleasant and memorable stay at Baby’s Villa. We would definitely choose this place again on our next visit to Munnar and highly recommend it to anyone looking for a comfortable stay with a caring and hospitable host." },
  { name: "Suku", place: "India", source: "Booking.com", text: "A Perfect Stay with Amazing Hospitality! ⭐❤️ We had a wonderful experience staying at Baby’s Villa Homestay in Munnar! The place was beautiful, comfortable, peaceful, and perfect for a relaxing getaway. What made our stay truly special was the warm hospitality and excellent care provided by our host, Jithu. He was incredibly friendly, helpful, and welcoming, making us feel right at home throughout our stay. The homestay had a lovely atmosphere, and everything made our experience even more memorable. Jithu’s genuine hospitality and attention to detail really stood out. We truly appreciated the comfort, cleanliness, and personal care we received. If you’re planning a trip to Munnar and looking for a cozy place with a welcoming host, Baby’s Villa Homestay is definitely worth choosing. Highly recommended for couples, families, and anyone looking for a peaceful and memorable stay! Thank you, Jithu, for making our stay so special. We would love to visit again! ❤️🌿🏡" },
]

// ---------- LOCATION ----------
export const location = {
  // Replace with the exact map link from Google Maps (Share > Embed a map) when you have it.
  mapQuery: "Kunchithanny, Munnar, Idukki, Kerala, India",
  // Names only. Add a distance ONLY after you have checked it, like: { name: "Eravikulam National Park", distance: "xx km" }
  nearby: [
    { name: "Munnar town" },
    { name: "Mattupetty Dam" },
    { name: "Eravikulam National Park" },
    { name: "Tea plantations of Munnar" },
  ],
}

// ---------- FOOTER ----------
// Add social links only if you have them, like: { label: "Instagram", href: "https://instagram.com/yourpage" }
export const socials = []