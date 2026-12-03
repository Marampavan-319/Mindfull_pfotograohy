// MindFull Photography — category browsing and product enquiry interactions
const productImages = {
  album: "assets/images/collections/photo-albums.jpg",
  albumPremium: "assets/images/memory-banner.jpg",
  albumSignature: "assets/images/memories/memory-starter.jpg",
  frame: "assets/images/collections/photo-frames.jpg",
  frameWall: "assets/images/collections/photo-frames-wall.jpg",
  calendar: "assets/images/collections/photo-calendars.jpg",
  polaroid: "assets/images/collections/polaroids.jpg",
  combo: "assets/images/collections/combo-bundle.jpg"
};

// Distinct imagery for each Family Memories package.
const familyProductImages = {
  mini: "assets/images/memories/family-memories.jpg",
  memoryBox: "assets/images/demo/memory-family.jpg",
  portrait: "assets/images/memories/family-memories.jpg",
  generations: "assets/images/demo/memory-family.jpg",
  wall: "assets/images/collections/photo-frames-wall.jpg"
};

// Individual product photography for Dad's Little Princess.
const dadsPrincessImages = {
  frame: "assets/images/memories/dads-little-princess.jpg",
  album: "assets/images/memories/dads-little-princess.jpg",
  calendar: "assets/images/collections/photo-calendars.jpg",
  memoryBox: "assets/images/memories/dads-little-princess.jpg",
  grand: "assets/images/hero-keepsakes.jpg"
};

// Individual product photography for Teacher's Memories.
const teacherMemoryImages = {
  thankYou: "assets/images/memories/teachers-memories.jpg",
  tribute: "assets/images/memories/teachers-memories.jpg",
  album: "assets/images/collections/photo-albums.jpg",
  gratitude: "assets/images/collections/photo-frames.jpg",
  yearbook: "assets/images/memories/teachers-memories.jpg"
};

// Individual product photography for Memory Starter.
const memoryStarterImages = {
  littleMoments: "assets/images/memories/memory-starter.jpg",
  everydayStories: "assets/images/collections/combo-bundle.jpg",
  firstFrame: "assets/images/collections/photo-frames.jpg",
  photoDays: "assets/images/collections/photo-calendars.jpg",
  miniAlbum: "assets/images/collections/photo-albums.jpg"
};

// Individual product photography for Friends Forever.
const friendsForeverImages = {
  bestie: "assets/images/memories/friends-forever.jpg",
  squad: "assets/images/memories/my-gang.jpg",
  chapters: "assets/images/memories/friends-forever.jpg",
  memoryWall: "assets/images/collections/photo-frames-wall.jpg",
  reunion: "assets/images/demo/memory-birthday.jpg"
};

// Individual product photography for Timeless Memories.
const timelessMemoryImages = {
  classic: "assets/images/memories/timeless-memories.jpg",
  heirloom: "assets/images/demo/memory-wedding.jpg",
  gallery: "assets/images/collections/photo-frames-wall.jpg",
  legacy: "assets/images/memories/timeless-memories.jpg",
  printbox: "assets/images/hero-keepsakes.jpg"
};

// Individual product photography for Department Chronicles.
const departmentChroniclesImages = {
  batchBook: "assets/images/memories/department-chronicles.jpg",
  farewell: "assets/images/demo/memory-college.jpg",
  campus: "assets/images/memories/my-gang.jpg",
  squad: "assets/images/memories/department-chronicles.jpg",
  finalBell: "assets/images/demo/memory-college.jpg"
};

// Individual product photography for Signature Collection.
const signatureCollectionImages = {
  luxeAlbum: "assets/images/hero-keepsakes.jpg",
  grandKeepsake: "assets/images/memories/signature-collection.jpg",
  portraitSuite: "assets/images/collections/combo-bundle.jpg",
  milestoneBox: "assets/images/memory-banner.jpg",
  archive: "assets/images/collections/photo-albums.jpg"
};

// Individual product photography for My Gang.
const myGangImages = {
  doubleFrame: "assets/images/memories/my-gang.jpg",
  squadCelebration: "assets/images/demo/memory-birthday.jpg",
  polaroidParty: "assets/images/collections/polaroids.jpg",
  roommates: "assets/images/memories/friends-forever.jpg",
  roadTrip: "assets/images/memories/my-gang.jpg"
};

function getAlbumImage(style) {
  if (style === "A3 Premium") return productImages.albumPremium;
  if (style === "Signature") return productImages.albumSignature;
  return productImages.album;
}

const fallbackProducts = [
  // Albums — catalogue page 2
  ...[
    ["80","A4",2199],["80","A3 Premium",2799],["80","Signature",3299],
    ["100","A4",2399],["100","A3 Premium",2999],["100","Signature",3499],
    ["150","A4",2999],["150","A3 Premium",3699],["150","Signature",4099],
    ["200","A4",3799],["200","A3 Premium",4399],["200","Signature",4799]
  ].map(([count,style,price]) => ({id:"album-"+count+"-"+style.toLowerCase().replaceAll(" ","-"),category:"albums",type:"album",name:count+" Photos · "+style+" Album",price,priceLabel:"₹"+price.toLocaleString("en-IN"),description:"A hardcover photo album for "+count+" photos in the "+style+" style.",details:["Photo count: "+count+" photos","Album style: "+style,"Catalogue price: ₹"+price.toLocaleString("en-IN")],image:getAlbumImage(style)})),
  // Frames — catalogue page 3
  {id:"frame-12x8",category:"frames",type:"frame",name:"12 × 8 Photo Frame",price:399,priceLabel:"₹399",description:"A 12 × 8 frame to display a favourite photograph.",details:["Frame size: 12 × 8","Catalogue price: ₹399"],image:productImages.frame},
  {id:"frame-12x18",category:"frames",type:"frame",name:"12 × 18 Photo Frame",price:599,priceLabel:"₹599",description:"A larger 12 × 18 frame for a treasured photograph.",details:["Frame size: 12 × 18","Catalogue price: ₹599"],image:productImages.frameWall},
  // Calendars — catalogue page 3; 6-page price not legible in extracted text, retained as catalogue-listed value from the provided pricing notes.
  {id:"calendar-3-page",category:"calendars",type:"calendar",name:"3-Page Photo Calendar",price:349,priceLabel:"₹349",description:"A three-page calendar featuring your selected photographs.",details:["Format: 3-page calendar","Catalogue price: ₹349"],image:productImages.calendar},
  {id:"calendar-6-page",category:"calendars",type:"calendar",name:"6-Page Photo Calendar",price:649,priceLabel:"₹649",description:"A six-page calendar featuring your selected photographs.",details:["Format: 6-page calendar","Catalogue price: ₹649"],image:productImages.calendar},
  // Polaroid — printed catalogue shows both ₹99 and ₹100 for 10 photos; do not silently choose one.
  {id:"polaroid-10",category:"polaroids",type:"polaroid",name:"10 Polaroid Photos",price:null,priceLabel:"Price to confirm",description:"A set of ten Polaroid-style photo prints.",details:["Quantity: 10 Polaroid photos","The catalogue displays both ₹99 and ₹100. Please confirm the current price."],image:productImages.polaroid},
  {id:"polaroid-20",category:"polaroids",type:"polaroid",name:"20 Polaroid Photos",price:null,priceLabel:"Included in selected combos",description:"A set of twenty Polaroid-style photo prints, listed as part of selected combo packages.",details:["Quantity: 20 Polaroid photos","Standalone price is not listed in the catalogue."],image:productImages.polaroid},
  // Combo collections — exactly two distinct products in each collection.
  // Prices below are illustrative catalogue prices; confirm with the business before accepting orders.
  {id:"family-mini",category:"combos",type:"combo",group:"family",name:"Family Mini Moments",price:899,priceLabel:"₹899",description:"A cheerful starter set for a favourite family photograph and everyday memories.",details:["1 × 12 × 8 family photo frame","1 × 3-page personalised photo calendar","5 Polaroid-style photo prints","Best for a small family gift"],image:familyProductImages.mini},
  {id:"family-memories",category:"combos",type:"combo",group:"family",name:"Family Memory Box",price:2499,priceLabel:"₹2,499",description:"A fuller family keepsake set with an album, display frame and photo calendar.",details:["1 × 80-photo A4 album","1 × 12 × 18 family portrait frame","1 × 6-page personalised photo calendar","10 Polaroid-style photo prints","Best for birthdays and family celebrations"],image:familyProductImages.memoryBox},

  {id:"memory-starter-1",category:"combos",type:"combo",group:"occasion",name:"Memory Starter · Little Moments",price:749,priceLabel:"₹749",description:"A simple first keepsake set for a few favourite photographs.",details:["1 × 12 × 8 tabletop photo frame","1 × 3-page photo calendar","Personalise with your own photographs"],image:memoryStarterImages.littleMoments},
  {id:"memory-starter-2",category:"combos",type:"combo",group:"occasion",name:"Memory Starter · Everyday Stories",price:1099,priceLabel:"₹1,099",description:"A starter collection with extra photo prints to share and display.",details:["1 × 12 × 8 photo frame","1 × 3-page photo calendar","10 Polaroid-style photo prints","A thoughtful gift for a friend or family member"],image:memoryStarterImages.everydayStories},

  {id:"friends-forever-1",category:"combos",type:"combo",group:"friends",name:"Friends Forever · Bestie Set",price:999,priceLabel:"₹999",description:"A friendship keepsake made for the photographs that always make you smile.",details:["1 × 12 × 8 friendship photo frame","1 × 3-page photo calendar","10 Polaroid-style photo prints","Ideal for a best-friend surprise"],image:friendsForeverImages.bestie},
  {id:"friends-forever-2",category:"combos",type:"combo",group:"friends",name:"Friends Forever · The Whole Squad",price:1799,priceLabel:"₹1,799",description:"A bigger shared-memory set for a close group of friends.",details:["1 × 12 × 18 group photo frame","1 × 6-page photo calendar","20 Polaroid-style photo prints","Room for group pictures and individual moments"],image:friendsForeverImages.squad},

  {id:"teachers-memories-1",category:"combos",type:"combo",group:"occasion",name:"Teacher's Memories · Thank You",price:899,priceLabel:"₹899",description:"A warm thank-you keepsake for a teacher who made a difference.",details:["1 × 12 × 8 appreciation photo frame","1 × 3-page photo calendar","10 Polaroid-style class photographs","Suitable for an individual teacher gift"],image:teacherMemoryImages.thankYou},
  {id:"teachers-memories-2",category:"combos",type:"combo",group:"occasion",name:"Teacher's Memories · Class Tribute",price:1599,priceLabel:"₹1,599",description:"A class memory collection to celebrate a teacher and an unforgettable year.",details:["1 × 12 × 18 class photograph frame","1 × 80-photo A4 album","1 × 3-page photo calendar","A keepsake for class or farewell celebrations"],image:teacherMemoryImages.tribute},

  {id:"timeless-1",category:"combos",type:"combo",group:"premium",name:"Timeless Memories · Classic",price:2899,priceLabel:"₹2,899",description:"A classic collection that brings printed photographs together in one place.",details:["1 × 80-photo A4 album","1 × 12 × 8 display frame","1 × 6-page photo calendar","10 Polaroid-style photo prints"],image:timelessMemoryImages.classic},
  {id:"timeless-2",category:"combos",type:"combo",group:"premium",name:"Timeless Memories · Heirloom",price:3899,priceLabel:"₹3,899",description:"A premium keepsake set for preserving a larger collection of special moments.",details:["1 × 150-photo A3 Premium album","1 × 12 × 18 display frame","1 × 6-page photo calendar","20 Polaroid-style photo prints"],image:timelessMemoryImages.heirloom},

  {id:"department-1",category:"combos",type:"combo",group:"occasion",name:"Department Chronicles · Batch Book",price:2999,priceLabel:"₹2,999",description:"A batch-focused collection for department days, events and campus friendships.",details:["1 × 100-photo A4 album","1 × 12 × 18 department group frame","10 Polaroid-style event prints","Great for class and department memories"],image:departmentChroniclesImages.batchBook},
  {id:"department-2",category:"combos",type:"combo",group:"occasion",name:"Department Chronicles · Farewell Edition",price:3599,priceLabel:"₹3,599",description:"A larger farewell keepsake for the photographs and people of your college years.",details:["1 × 150-photo A4 album","1 × 12 × 8 group photo frame","1 × 6-page photo calendar","20 Polaroid-style farewell prints"],image:departmentChroniclesImages.farewell},

  {id:"signature-1",category:"combos",type:"combo",group:"premium",name:"Signature Collection · Luxe Album",price:4299,priceLabel:"₹4,299",description:"A refined premium album set with a calendar to revisit your favourite moments.",details:["1 × 100-photo A3 Premium album","1 × 6-page photo calendar","1 × 12 × 8 coordinating frame","Premium presentation for milestone occasions"],image:signatureCollectionImages.luxeAlbum},
  {id:"signature-2",category:"combos",type:"combo",group:"premium",name:"Signature Collection · Grand Keepsake",price:5199,priceLabel:"₹5,199",description:"The larger signature set, designed around a premium album and statement frame.",details:["1 × 200-photo Signature album","1 × 12 × 18 statement photo frame","1 × 6-page photo calendar","20 Polaroid-style photo prints"],image:signatureCollectionImages.grandKeepsake},

  {id:"my-gang-1",category:"combos",type:"combo",group:"friends",name:"My Gang · Double Frame",price:999,priceLabel:"₹999",description:"A compact set for two favourite group photos and shared memories.",details:["2 × 12 × 8 photo frames","10 Polaroid-style group prints","Great for roommates and close friends"],image:myGangImages.doubleFrame},
  {id:"my-gang-2",category:"combos",type:"combo",group:"friends",name:"My Gang · Squad Celebration",price:2199,priceLabel:"₹2,199",description:"A celebration pack for a whole squad, with multiple ways to display your memories.",details:["3 × 12 × 8 photo frames","1 × 3-page photo calendar","20 Polaroid-style group prints","Ideal for birthdays, reunions and farewells"],image:myGangImages.squadCelebration},

  // Additional distinct packages: each collection contains exactly five products.
  {id:"family-portrait-story",category:"combos",type:"combo",group:"family",name:"Family Portrait Story",price:1399,priceLabel:"₹1,399",description:"A personalised display set for a favourite family portrait and the moments around it.",details:["1 × 12 × 18 family portrait frame","1 × 3-page photo calendar","10 Polaroid-style family prints","Personalise with your own photographs"],image:familyProductImages.portrait},
  {id:"family-generations-album",category:"combos",type:"combo",group:"family",name:"Generations Keepsake Album",price:3199,priceLabel:"₹3,199",description:"A photo-led keepsake package for bringing family generations and celebrations together.",details:["1 × 100-photo A3 Premium album","1 × 12 × 8 tabletop frame","20 Polaroid-style family prints","Designed for family milestones and reunions"],image:familyProductImages.generations},
  {id:"family-wall-moments",category:"combos",type:"combo",group:"family",name:"Family Wall of Moments",price:1899,priceLabel:"₹1,899",description:"A coordinated set for displaying family photographs at home and keeping a few prints close.",details:["2 × 12 × 8 photo frames","1 × 6-page photo calendar","10 Polaroid-style prints","A mix of wall display and desk keepsakes"],image:familyProductImages.wall},

  {id:"starter-first-frame",category:"combos",type:"combo",group:"occasion",name:"Memory Starter · First Frame",price:599,priceLabel:"₹599",description:"A simple first keepsake for one meaningful photograph and a few matching prints.",details:["1 × 12 × 8 photo frame","5 Polaroid-style photo prints","Choose a favourite photo for the frame","A compact starter gift"],image:memoryStarterImages.firstFrame},
  {id:"starter-photo-days",category:"combos",type:"combo",group:"occasion",name:"Memory Starter · Photo Days",price:1299,priceLabel:"₹1,299",description:"A small collection for turning everyday photographs into a calendar and shareable prints.",details:["1 × 6-page photo calendar","1 × 12 × 8 photo frame","15 Polaroid-style photo prints","Personalise with everyday moments"],image:memoryStarterImages.photoDays},
  {id:"starter-album-bundle",category:"combos",type:"combo",group:"occasion",name:"Memory Starter · Mini Album Bundle",price:1699,priceLabel:"₹1,699",description:"An entry-level album package for a curated set of favourite memories.",details:["1 × 80-photo A4 album","1 × 12 × 8 display frame","5 Polaroid-style photo prints","Suitable for a birthday or personal keepsake"],image:memoryStarterImages.miniAlbum},

  {id:"friends-forever-scrapbook",category:"combos",type:"combo",group:"friends",name:"Friends Forever · Shared Chapters",price:2299,priceLabel:"₹2,299",description:"A friendship album package for the trips, celebrations and everyday stories you share.",details:["1 × 80-photo A4 album","1 × 12 × 8 friendship frame","15 Polaroid-style group prints","Made for shared photographs and inside jokes"],image:friendsForeverImages.chapters},
  {id:"friends-forever-memory-wall",category:"combos",type:"combo",group:"friends",name:"Friends Forever · Memory Wall",price:1499,priceLabel:"₹1,499",description:"A display-focused friendship set for a room, shared flat or favourite hangout.",details:["2 × 12 × 18 group photo frames","1 × 3-page photo calendar","5 Polaroid-style prints","Choose two favourite squad photographs"],image:friendsForeverImages.memoryWall},
  {id:"friends-forever-reunion",category:"combos",type:"combo",group:"friends",name:"Friends Forever · Reunion Pack",price:2599,priceLabel:"₹2,599",description:"A reunion package for bringing old friends together through printed photographs.",details:["1 × 100-photo A4 album","1 × 12 × 18 group frame","20 Polaroid-style reunion prints","A keepsake for meetups and reunions"],image:friendsForeverImages.reunion},

  {id:"teachers-memories-class-album",category:"combos",type:"combo",group:"occasion",name:"Teacher’s Memories · Class Album",price:2499,priceLabel:"₹2,499",description:"A class album package to preserve classroom moments, celebrations and student messages.",details:["1 × 100-photo A4 album","1 × 12 × 8 appreciation frame","10 Polaroid-style class prints","Suitable for a class presentation"],image:teacherMemoryImages.album},
  {id:"teachers-memories-gratitude",category:"combos",type:"combo",group:"occasion",name:"Teacher’s Memories · Gratitude Set",price:1199,priceLabel:"₹1,199",description:"A thoughtful appreciation set with a framed photograph and a collection of class memories.",details:["1 × 12 × 18 appreciation frame","1 × 3-page photo calendar","10 Polaroid-style class prints","Personalise with a class photo"],image:teacherMemoryImages.gratitude},
  {id:"teachers-memories-yearbook",category:"combos",type:"combo",group:"occasion",name:"Teacher’s Memories · Yearbook Edition",price:3299,priceLabel:"₹3,299",description:"A larger class keepsake package for a memorable academic year or farewell.",details:["1 × 150-photo A4 album","1 × 12 × 18 class frame","1 × 6-page photo calendar","15 Polaroid-style event prints"],image:teacherMemoryImages.yearbook},

  {id:"timeless-memories-gallery",category:"combos",type:"combo",group:"premium",name:"Timeless Memories · Gallery Set",price:3499,priceLabel:"₹3,499",description:"A premium display package that pairs a large album with coordinated photo frames.",details:["1 × 100-photo A3 Premium album","2 × 12 × 8 display frames","1 × 3-page photo calendar","10 Polaroid-style prints"],image:timelessMemoryImages.gallery},
  {id:"timeless-memories-legacy",category:"combos",type:"combo",group:"premium",name:"Timeless Memories · Legacy Edition",price:4699,priceLabel:"₹4,699",description:"A substantial keepsake collection for anniversaries, milestone birthdays and family stories.",details:["1 × 200-photo A3 Premium album","1 × 12 × 18 statement frame","1 × 6-page photo calendar","15 Polaroid-style prints"],image:timelessMemoryImages.legacy},
  {id:"timeless-memories-printbox",category:"combos",type:"combo",group:"premium",name:"Timeless Memories · Print & Display",price:2199,priceLabel:"₹2,199",description:"A balanced album-and-display package for preserving and showing selected photographs.",details:["1 × 80-photo A3 Premium album","1 × 12 × 18 display frame","20 Polaroid-style photo prints","A practical mix of album and display formats"],image:timelessMemoryImages.printbox},

  {id:"department-chronicles-campus",category:"combos",type:"combo",group:"occasion",name:"Department Chronicles · Campus Years",price:2799,priceLabel:"₹2,799",description:"A college-life collection for department events, classroom memories and campus friendships.",details:["1 × 100-photo A4 album","1 × 12 × 18 department frame","1 × 3-page photo calendar","10 Polaroid-style campus prints"],image:departmentChroniclesImages.campus},
  {id:"department-chronicles-squad",category:"combos",type:"combo",group:"occasion",name:"Department Chronicles · Class Squad",price:1999,priceLabel:"₹1,999",description:"A group-focused keepsake package for classmates who want to display their favourite moments.",details:["2 × 12 × 18 group photo frames","1 × 3-page photo calendar","15 Polaroid-style event prints","Ideal for a classroom or shared space"],image:departmentChroniclesImages.squad},
  {id:"department-chronicles-signoff",category:"combos",type:"combo",group:"occasion",name:"Department Chronicles · Final Bell",price:4199,priceLabel:"₹4,199",description:"A farewell-focused package for preserving the people, events and memories of a graduating batch.",details:["1 × 200-photo A4 album","1 × 12 × 18 batch frame","1 × 6-page photo calendar","20 Polaroid-style farewell prints"],image:departmentChroniclesImages.finalBell},

  {id:"signature-collection-portrait",category:"combos",type:"combo",group:"premium",name:"Signature Collection · Portrait Suite",price:3799,priceLabel:"₹3,799",description:"A polished portrait package combining a premium album with a statement display frame.",details:["1 × 100-photo A3 Premium album","1 × 12 × 18 portrait frame","1 × 6-page photo calendar","10 Polaroid-style prints"],image:signatureCollectionImages.portraitSuite},
  {id:"signature-collection-milestone",category:"combos",type:"combo",group:"premium",name:"Signature Collection · Milestone Box",price:5799,priceLabel:"₹5,799",description:"A larger signature package for weddings, anniversaries and important life milestones.",details:["1 × 200-photo Signature album","2 × 12 × 18 photo frames","1 × 6-page photo calendar","20 Polaroid-style milestone prints"],image:signatureCollectionImages.milestoneBox},
  {id:"signature-collection-archive",category:"combos",type:"combo",group:"premium",name:"Signature Collection · The Archive",price:4999,priceLabel:"₹4,999",description:"A premium archival-style package for keeping an extensive set of photographs together.",details:["1 × 150-photo Signature album","1 × 12 × 18 display frame","2 × 3-page photo calendars","20 Polaroid-style prints"],image:signatureCollectionImages.archive},

  {id:"my-gang-polaroid-party",category:"combos",type:"combo",group:"friends",name:"My Gang · Polaroid Party",price:1299,priceLabel:"₹1,299",description:"A print-heavy package for sharing squad photos at parties, trips and get-togethers.",details:["30 Polaroid-style group prints","1 × 12 × 8 group photo frame","1 × 3-page photo calendar","Great for a birthday or get-together"],image:myGangImages.polaroidParty},
  {id:"my-gang-roommates",category:"combos",type:"combo",group:"friends",name:"My Gang · Roommates Edition",price:1899,priceLabel:"₹1,899",description:"A shared-room keepsake set for roommates and close friends living together.",details:["2 × 12 × 8 photo frames","1 × 80-photo A4 album","10 Polaroid-style prints","A mix of personal and group memories"],image:myGangImages.roommates},
  {id:"my-gang-roadtrip",category:"combos",type:"combo",group:"friends",name:"My Gang · Road Trip Stories",price:2399,priceLabel:"₹2,399",description:"A travel-memory package for the places, people and funny moments from your group trips.",details:["1 × 100-photo A4 album","1 × 12 × 18 group frame","1 × 3-page photo calendar","15 Polaroid-style travel prints"],image:myGangImages.roadTrip},

  // Dad’s Little Princess — five dedicated father-and-daughter keepsake packages.
  {id:"dads-little-princess-frame",category:"combos",type:"combo",group:"dads-little-princess",name:"Dad’s Little Princess · Forever Frame",price:799,priceLabel:"₹799",description:"A sweet framed keepsake for a favourite father-and-daughter photograph.",details:["1 × 12 × 18 personalised photo frame","5 Polaroid-style matching prints","Add a short name or message","A thoughtful birthday or Father’s Day gift"],image:dadsPrincessImages.frame},
  {id:"dads-little-princess-album",category:"combos",type:"combo",group:"dads-little-princess",name:"Dad’s Little Princess · Little Story Album",price:1899,priceLabel:"₹1,899",description:"A compact photo album for the little adventures, celebrations and everyday moments shared with dad.",details:["1 × 80-photo A4 album","1 × 12 × 8 tabletop frame","5 Polaroid-style prints","Personalise with father-and-daughter photographs"],image:dadsPrincessImages.album},
  {id:"dads-little-princess-calendar",category:"combos",type:"combo",group:"dads-little-princess",name:"Dad’s Little Princess · Days with Dad",price:1199,priceLabel:"₹1,199",description:"A photo calendar that brings a favourite father-and-daughter memory to every season.",details:["1 × 6-page personalised photo calendar","1 × 12 × 8 photo frame","10 Polaroid-style prints","Choose photographs for the calendar pages"],image:dadsPrincessImages.calendar},
  {id:"dads-little-princess-memory-box",category:"combos",type:"combo",group:"dads-little-princess",name:"Dad’s Little Princess · Memory Box",price:2499,priceLabel:"₹2,499",description:"A fuller keepsake set for preserving special occasions, milestones and everyday memories.",details:["1 × 100-photo A4 album","1 × 12 × 18 portrait frame","1 × 3-page photo calendar","10 Polaroid-style prints"],image:dadsPrincessImages.memoryBox},
  {id:"dads-little-princess-grand",category:"combos",type:"combo",group:"dads-little-princess",name:"Dad’s Little Princess · Always His Girl",price:3299,priceLabel:"₹3,299",description:"A premium collection celebrating the bond between a father and daughter through a larger album and display pieces.",details:["1 × 150-photo A3 Premium album","1 × 12 × 18 statement frame","1 × 6-page photo calendar","20 Polaroid-style prints"],image:dadsPrincessImages.grand}

];

let catalogProducts = [...fallbackProducts];
let currentUser = null;
let cartState = {
  items: [],
  itemCount: 0,
  subtotal: 0,
  hasUnpricedItems: false
};

async function apiFetch(url, options = {}) {
  const isFormData = typeof FormData !== "undefined" && options.body instanceof FormData;
  const config = {
    credentials: "same-origin",
    headers: {
      ...(options.body && !isFormData ? { "Content-Type": "application/json" } : {}),
      ...(options.headers || {})
    },
    ...options
  };

  const response = await fetch(url, config);
  let data = null;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(data?.message || `Request failed (${response.status})`);
    error.status = response.status;
    error.data = data;
    throw error;
  }

  return data;
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const headerMarkup = `<header class="site-header"><div class="container navbar"><a class="brand" href="index.html"><span class="brand-mark">M</span><span class="brand-copy"><strong>MINDFULL</strong><small>PHOTOGRAPHY</small></span></a><button class="menu-toggle" id="menuToggle" type="button" aria-label="Open navigation" aria-controls="primaryNav" aria-expanded="false"><span></span><span></span><span></span></button><nav class="nav-links" id="primaryNav"><a href="index.html">Home</a><a href="albums.html">Albums</a><a href="frames.html">Frames</a><a href="calendars.html">Calendars</a><a href="polaroids.html">Polaroids</a><a href="create-memory.html">Create Memory</a></nav><a class="cart-link" href="cart.html" aria-label="Shopping cart"><svg class="cart-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/></svg><span id="cartCount">0</span></a><a class="header-cta" href="index.html#collections"><span class="header-cta-copy">Explore collections</span><span class="header-cta-icon" aria-hidden="true">↗</span></a><a class="header-account-link" id="headerAccountLink" href="auth.html?mode=signup">Sign up / Log in</a></div></header>`;
const footerMarkup = `<footer class="site-footer"><div class="container footer-main"><div class="footer-brand"><a class="brand brand-footer" href="index.html"><span class="brand-mark">M</span><span class="brand-copy"><strong>MINDFULL</strong><small>PHOTOGRAPHY</small></span></a><p>Creating Smiles.<br>Preserving Relationships.</p></div><div class="footer-column"><h3>Explore</h3><a href="index.html">Home</a><a href="albums.html">Albums</a><a href="frames.html">Frames</a><a href="combos.html">Combo collections</a></div><div class="footer-column"><h3>More products</h3><a href="calendars.html">Calendars</a><a href="polaroids.html">Polaroids</a><a href="create-memory.html">Custom Memory Creator</a></div><div class="footer-column"><h3>Ordering</h3><p>Choose a product and submit an enquiry or order request directly through your account.</p></div></div><div class="container footer-bottom"><p>© <span id="currentYear"></span> MindFull Photography. All rights reserved.</p><p>Made for memories. ♡</p></div></footer>`;

function productCard(product) {
  return `<article class="product-card"><a class="product-image" href="product.html?id=${encodeURIComponent(product.id)}"><img src="${escapeHtml(product.image || productImages[product.type] || productImages.combo)}" alt="${escapeHtml(product.name)}"><span class="product-label">${product.type === "combo" ? "COMBO COLLECTION" : escapeHtml(product.category.toUpperCase())}</span></a><div class="product-details"><p class="product-category">${escapeHtml(product.category.toUpperCase())}</p><h3>${escapeHtml(product.name)}</h3><div class="product-meta"><strong>${escapeHtml(product.priceLabel)}</strong><a href="product.html?id=${encodeURIComponent(product.id)}">View details <span>↗</span></a></div><button class="add-cart-button" type="button" data-add-cart="${escapeHtml(product.id)}">Add to bag +</button></div></article>`;
}
function getComboCollection(product) {
  if (product.id.startsWith("dads-little-princess-")) return "dads-little-princess";
  if (product.id.startsWith("family-") || product.id.startsWith("daddys-") || product.id.startsWith("dads-") || product.id.startsWith("moms-")) return "family";
  if (product.id.startsWith("memory-starter-")) return "memory-starter";
  if (product.id.startsWith("friends-forever-")) return "friends-forever";
  if (product.id.startsWith("teachers-memories-")) return "teachers-memories";
  if (product.id.startsWith("timeless-")) return "timeless";
  if (product.id.startsWith("department-")) return "department";
  if (product.id.startsWith("signature-")) return "signature";
  if (product.id.startsWith("my-gang-")) return "my-gang";
  return "other";
}

async function loadCatalog(category = null) {
  try {
    const query = category ? `?category=${encodeURIComponent(category)}` : "";
    const data = await apiFetch(`/api/products${query}`);
    if (Array.isArray(data?.products) && data.products.length > 0) {
      if (category) {
        return data.products;
      }
      catalogProducts = data.products;
    }
  } catch {
    // Keep built-in catalogue if backend database is not yet seeded or reachable.
  }
  return category ? catalogProducts.filter(p => p.category === category) : catalogProducts;
}

async function renderCategory() {
  const filename = location.pathname.split("/").pop() || "index.html";
  const category = filename.replace(".html", "");
  const target = document.getElementById("categoryProducts");
  if (!target) return;
  const list = await loadCatalog(category);
  const count = document.getElementById("catalogCount");
  const renderList = items => {
    target.innerHTML = items.map(productCard).join("") || '<div class="empty-state"><h2>No products found</h2><p>Try another collection filter.</p></div>';
    if (count) count.textContent = "Showing " + items.length + " of " + list.length + " catalogue options";
  };
  renderList(list);
  if (category === "combos") {
    const filters = document.getElementById("comboFilters");
    filters?.addEventListener("click", event => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;
      filters.querySelectorAll("button").forEach(item => {
        const active = item === button;
        item.classList.toggle("active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      const filter = button.dataset.filter;
      // Keep the selected collection in the URL so refresh restores the right view.
      const url = new URL(window.location.href);
      if (filter === "all") url.searchParams.delete("filter");
      else url.searchParams.set("filter", filter);
      history.replaceState({}, "", url.pathname + url.search + url.hash);
      renderList(list.filter(p => filter === "all" || getComboCollection(p) === filter));
    });

    const requestedFilter = new URLSearchParams(location.search).get("filter");
    if (requestedFilter) {
      const requestedButton = document.querySelector('#comboFilters [data-filter="' + requestedFilter + '"]');
      if (requestedButton) requestedButton.click();
    }
  }
}
async function renderProduct() {
  const root = document.getElementById("productDetail");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  let product = null;
  if (id) {
    try {
      const data = await apiFetch(`/api/products/${encodeURIComponent(id)}`);
      product = data?.product || null;
    } catch {
      product = catalogProducts.find(item => item.id === id) || null;
    }
  }
  if (!product) {
    root.innerHTML = '<div class="empty-state"><h1>Product not found</h1><p>Please return to a category and choose a product.</p><a class="button button-dark" href="index.html">Back to home</a></div>';
    return;
  }
  const price = product.priceLabel;
  root.innerHTML = `<a class="back-link" href="${escapeHtml(product.category)}.html">← Back to ${product.category === "combos" ? "combo collections" : escapeHtml(product.category)}</a><div class="detail-grid"><div class="detail-image"><img src="${escapeHtml(product.image || productImages[product.type] || productImages.combo)}" alt="${escapeHtml(product.name)}"></div><div class="detail-copy"><p class="eyebrow">${escapeHtml(product.category.toUpperCase())}</p><h1>${escapeHtml(product.name)}</h1><p class="detail-price">${escapeHtml(price)}</p><p class="detail-description">${escapeHtml(product.description)}</p><h2>What's included</h2><ul class="detail-list">${(product.details || []).map(line => `<li>${escapeHtml(line)}</li>`).join("")}</ul><div class="detail-actions"><button class="button button-dark" id="addDetailCart" type="button">Add to bag +</button><button class="button button-gold" id="showEnquiry" type="button">Enquire about this <span>→</span></button></div><ul class="quick-points catalog-note"><li>Submit your enquiry directly to MindFull Photography</li><li>Also get a formatted copy for WhatsApp or email</li></ul></div></div><section class="enquiry-panel" id="enquiryPanel" hidden><div><p class="eyebrow">LET'S MAKE IT YOURS</p><h2>Submit your enquiry</h2><ul class="quick-points"><li>Enter your contact details</li><li>Add customisation requests if needed</li><li>We save your enquiry and prepare a copy</li></ul></div><form id="enquiryForm"><label for="customerName">Your name</label><input id="customerName" name="customerName" required placeholder="Enter your name" value="${escapeHtml(currentUser?.name || "")}"><label for="customerEmail">Email address</label><input id="customerEmail" name="customerEmail" type="email" placeholder="you@example.com" value="${escapeHtml(currentUser?.email || "")}"><label for="customerPhone">Phone number</label><input id="customerPhone" name="customerPhone" required inputmode="tel" placeholder="Enter your phone number"><label for="customerNote">Additional details (optional)</label><textarea id="customerNote" name="customerNote" rows="3" placeholder="Customization, quantity or questions"></textarea><button class="button button-dark" id="submitEnquiryBtn" type="submit">Send enquiry</button><p id="enquirySubmitStatus" class="catalog-note" aria-live="polite"></p></form><div class="prepared-message" id="preparedMessage" hidden><label for="messageOutput">Your enquiry message</label><textarea id="messageOutput" rows="7" readonly></textarea><button class="button button-gold" id="copyEnquiry" type="button">Copy enquiry</button><p id="copyStatus" class="catalog-note" aria-live="polite"></p></div></section>`;
  document.getElementById("addDetailCart").addEventListener("click", async () => {
    const button = document.getElementById("addDetailCart");
    const added = await addToCart(product.id);
    if (added) button.textContent = "Added to bag ✓";
  });
  document.getElementById("showEnquiry").addEventListener("click", () => {
    if (!isSignedIn()) { requireSignIn(); return; }
    const panel = document.getElementById("enquiryPanel");
    panel.hidden = false;
    panel.scrollIntoView({behavior:"smooth",block:"start"});
  });
  document.getElementById("enquiryForm").addEventListener("submit", async event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const submitBtn = document.getElementById("submitEnquiryBtn");
    const submitStatus = document.getElementById("enquirySubmitStatus");
    const customerName = String(form.get("customerName") || "").trim();
    const customerEmail = String(form.get("customerEmail") || "").trim();
    const customerPhone = String(form.get("customerPhone") || "").trim();
    const customerNote = String(form.get("customerNote") || "").trim();
    const message = [
      "Hello MindFull Photography, I would like to enquire about:",
      "Product: " + product.name,
      "Listed price: " + product.priceLabel,
      "Name: " + customerName,
      "Phone: " + customerPhone,
      "Additional details: " + (customerNote || "Not specified")
    ].join("\n");
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending enquiry...";
    submitStatus.textContent = "";
    try {
      const response = await apiFetch("/api/enquiries", {
        method: "POST",
        body: JSON.stringify({
          productSlug: product.id,
          productName: product.name,
          customerName,
          customerEmail,
          customerPhone,
          message
        })
      });
      submitStatus.textContent = `Enquiry #${response.enquiry.id} saved. We will get back to you soon.`;
    } catch (error) {
      submitStatus.textContent = error.message || "Could not save to server right now, but your message is ready to copy below.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send enquiry";
      document.getElementById("messageOutput").value = message;
      document.getElementById("preparedMessage").hidden = false;
    }
  });
  document.getElementById("copyEnquiry").addEventListener("click", async () => {
    const output = document.getElementById("messageOutput");
    try { await navigator.clipboard.writeText(output.value); document.getElementById("copyStatus").textContent = "Enquiry copied. Send it through the official business contact channel."; }
    catch { output.select(); document.execCommand("copy"); document.getElementById("copyStatus").textContent = "Select and copy the enquiry message."; }
  });
}

function updateCartCount() {
  const count = cartState.itemCount || 0;
  document.querySelectorAll("#cartCount").forEach(node => node.textContent = count);
}
async function refreshCart() {
  if (!isSignedIn()) {
    cartState = { items: [], itemCount: 0, subtotal: 0, hasUnpricedItems: false };
    updateCartCount();
    return cartState;
  }
  try {
    const data = await apiFetch("/api/cart");
    cartState = {
      items: data.items || [],
      itemCount: data.itemCount || 0,
      subtotal: data.subtotal || 0,
      hasUnpricedItems: Boolean(data.hasUnpricedItems)
    };
  } catch (error) {
    if (error.status === 401) {
      currentUser = null;
      cartState = { items: [], itemCount: 0, subtotal: 0, hasUnpricedItems: false };
    }
  }
  updateCartCount();
  return cartState;
}
async function addToCart(productId) {
  if (!isSignedIn()) { requireSignIn(); return false; }
  try {
    const data = await apiFetch("/api/cart", {
      method: "POST",
      body: JSON.stringify({ productId, quantity: 1 })
    });
    cartState = {
      items: data.items || [],
      itemCount: data.itemCount || 0,
      subtotal: data.subtotal || 0,
      hasUnpricedItems: Boolean(data.hasUnpricedItems)
    };
    updateCartCount();
    return true;
  } catch (error) {
    if (error.status === 401) { requireSignIn(); return false; }
    alert(error.message || "Could not add item to bag.");
    return false;
  }
}
async function updateCartItemQuantity(productId, quantity) {
  const data = await apiFetch(`/api/cart/${encodeURIComponent(productId)}`, {
    method: "PATCH",
    body: JSON.stringify({ quantity })
  });
  cartState = {
    items: data.items || [],
    itemCount: data.itemCount || 0,
    subtotal: data.subtotal || 0,
    hasUnpricedItems: Boolean(data.hasUnpricedItems)
  };
  updateCartCount();
}
async function removeCartItem(productId) {
  const data = await apiFetch(`/api/cart/${encodeURIComponent(productId)}`, {
    method: "DELETE"
  });
  cartState = {
    items: data.items || [],
    itemCount: data.itemCount || 0,
    subtotal: data.subtotal || 0,
    hasUnpricedItems: Boolean(data.hasUnpricedItems)
  };
  updateCartCount();
}
function renderTrustStrip() {
  const hero = document.querySelector(".page-hero");
  if (!hero || document.querySelector(".trust-strip")) return;
  hero.insertAdjacentHTML("afterend", `<section class="trust-strip"><div class="container trust-strip-grid"><div><strong>15 years</strong><span>Photography experience</span></div><div><strong>Made for memories</strong><span>Albums, frames and keepsakes</span></div><div><strong>Clear catalogue</strong><span>Product details and listed prices</span></div><div><strong>Personal enquiry</strong><span>Ask before confirming your order</span></div></div></section>`);
}
function renderOrdersHistorySection(orders) {
  if (!orders || !orders.length) return "";
  return `<section class="checkout-panel" style="display:block;margin-top:32px;">
    <p class="eyebrow">YOUR ACCOUNT ORDERS</p>
    <h2>Recent order requests</h2>
    <div class="cart-items" style="margin-top:16px;">
      ${orders.map(order => `<article class="cart-item" style="grid-template-columns:1fr auto;align-items:start;">
        <div class="cart-item-copy">
          <p class="product-category">${escapeHtml(order.orderNumber)} · ${escapeHtml(order.status.toUpperCase())}</p>
          <h2>₹${Number(order.totalAmount || 0).toLocaleString("en-IN")}</h2>
          <div style="display:grid;gap:8px;margin-top:6px;">
            ${order.items.map(i => `
              <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;">
                ${i.previewImagePath ? `<img src="${escapeHtml(i.previewImagePath)}" alt="${escapeHtml(i.productName)}" style="width:48px;height:48px;object-fit:cover;border-radius:4px;">` : ""}
                <div>
                  <strong style="font-size:13px;color:var(--green-deep);">${escapeHtml(i.productName)} × ${i.quantity}</strong>
                  ${i.customOptions?.summary ? `<p class="catalog-note" style="margin:2px 0 0;">${escapeHtml(i.customOptions.summary.join(" · "))}</p>` : ""}
                </div>
              </div>
            `).join("")}
          </div>
        </div>
        <span class="catalog-note">${new Date(order.createdAt).toLocaleDateString("en-IN")}</span>
      </article>`).join("")}
    </div>
  </section>`;
}

async function renderCart() {
  const root = document.getElementById("cartPage");
  if (!root) return;
  if (!isSignedIn()) { root.innerHTML = `<div class="empty-state"><p class="eyebrow">MEMBERS CHECKOUT</p><h1>Sign in to continue.</h1><ul class="quick-points"><li>Browse all products without signing in</li><li>Sign up to save items in your bag</li><li>Submit an order enquiry when ready</li></ul><a class="button button-dark" href="auth.html?mode=signup&next=cart.html">Sign up to continue →</a></div>`; return; }

  await refreshCart();
  let pastOrders = [];
  try {
    const ordersRes = await apiFetch("/api/orders");
    pastOrders = ordersRes.orders || [];
  } catch {
    pastOrders = [];
  }

  const items = cartState.items;
  if (!items.length) {
    root.innerHTML = `<div class="empty-state"><p class="eyebrow">YOUR KEEPSAKES</p><h1>Your bag is waiting for a memory.</h1><p>Explore the collections or design a custom memory keepsake.</p><div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;"><a class="button button-dark" href="combos.html">Explore collections →</a><a class="button button-gold" href="create-memory.html">Create custom memory +</a></div></div>${renderOrdersHistorySection(pastOrders)}`;
    return;
  }
  const total = cartState.subtotal;
  const hasUnpriced = cartState.hasUnpricedItems;
  root.innerHTML = `<div class="cart-layout"><div><div class="listing-heading"><h1>Your shopping bag</h1><p>${cartState.itemCount} item(s)</p></div><div class="cart-items">${items.map(({product,quantity}) => {
    const isCustom = product.type === "custom" && product.customDesignId;
    const itemHref = isCustom ? `create-memory.html?designId=${encodeURIComponent(product.customDesignId)}` : `product.html?id=${encodeURIComponent(product.id)}`;
    const linkLabel = isCustom ? "Edit Design ↗" : "Details ↗";
    const summaryMarkup = isCustom && Array.isArray(product.customSummary)
      ? `<p class="catalog-note" style="margin:6px 0 0;">${escapeHtml(product.customSummary.join(" · "))}</p>`
      : "";
    return `<article class="cart-item"><img src="${escapeHtml(product.image || productImages[product.type] || productImages.combo)}" alt="${escapeHtml(product.name)}"><div class="cart-item-copy"><p class="product-category">${isCustom ? "CUSTOM MEMORY" : escapeHtml(product.category.toUpperCase())}</p><h2>${escapeHtml(product.name)}</h2><strong>${escapeHtml(product.priceLabel)}</strong>${summaryMarkup}<div class="quantity-control"><button type="button" data-quantity="${escapeHtml(product.id)}" data-next-qty="${quantity - 1}" aria-label="Decrease quantity">−</button><span>${quantity}</span><button type="button" data-quantity="${escapeHtml(product.id)}" data-next-qty="${quantity + 1}" aria-label="Increase quantity">+</button><button class="remove-item" type="button" data-remove="${escapeHtml(product.id)}">Remove</button></div></div><a class="cart-view-link" href="${itemHref}">${linkLabel}</a></article>`;
  }).join("")}</div></div><aside class="cart-summary"><p class="eyebrow">ORDER SUMMARY</p><h2>Estimated total</h2><strong class="cart-total">₹${total.toLocaleString("en-IN")}</strong>${hasUnpriced ? '<ul class="quick-points catalog-note"><li>Some prices need confirmation</li><li>Unconfirmed prices are not included in the total</li></ul>' : ''}<ul class="quick-points catalog-note"><li>This saves your order enquiry to your account</li><li>Availability and final price will be confirmed</li></ul><button class="button button-gold" id="prepareOrder" type="button">Prepare order enquiry →</button><a class="continue-link" href="combos.html">Continue exploring</a><a class="continue-link" href="create-memory.html">Create another custom memory</a></aside></div><section class="checkout-panel" id="checkoutPanel" hidden><div><p class="eyebrow">ONE LAST STEP</p><h2>Submit your order enquiry</h2><ul class="quick-points"><li>Enter your contact details</li><li>Save your order request to your account</li><li>Copy a summary if needed</li></ul></div><form id="checkoutForm"><label for="orderName">Your name</label><input id="orderName" required placeholder="Enter your name" value="${escapeHtml(currentUser?.name || "")}"><label for="orderEmail">Email address</label><input id="orderEmail" type="email" required placeholder="you@example.com" value="${escapeHtml(currentUser?.email || "")}"><label for="orderPhone">Phone number</label><input id="orderPhone" required inputmode="tel" placeholder="Enter your phone number"><label for="orderAddress">Delivery address (optional)</label><textarea id="orderAddress" rows="2" placeholder="Street, city, pincode"></textarea><label for="orderNotes">Special instructions (optional)</label><textarea id="orderNotes" rows="3" placeholder="Photo preferences, quantities or questions"></textarea><button class="button button-dark" id="submitOrderBtn" type="submit">Submit order enquiry</button><p id="orderSubmitStatus" class="catalog-note" aria-live="polite"></p></form><div class="order-message" id="orderMessage" hidden><label for="orderOutput">Your saved order enquiry</label><textarea id="orderOutput" rows="12" readonly></textarea><button class="button button-gold" id="copyOrder" type="button">Copy order enquiry</button><p id="orderCopyStatus" class="catalog-note" aria-live="polite"></p></div></section>${renderOrdersHistorySection(pastOrders)}`;
  root.querySelectorAll("[data-quantity]").forEach(button => button.addEventListener("click", async () => {
    button.disabled = true;
    try {
      await updateCartItemQuantity(button.dataset.quantity, Number(button.dataset.nextQty));
      await renderCart();
    } catch (error) {
      alert(error.message || "Could not update quantity.");
      button.disabled = false;
    }
  }));
  root.querySelectorAll("[data-remove]").forEach(button => button.addEventListener("click", async () => {
    button.disabled = true;
    try {
      await removeCartItem(button.dataset.remove);
      await renderCart();
    } catch (error) {
      alert(error.message || "Could not remove item.");
      button.disabled = false;
    }
  }));
  document.getElementById("prepareOrder").addEventListener("click", () => {
    const panel = document.getElementById("checkoutPanel");
    panel.hidden = false;
    panel.scrollIntoView({behavior:"smooth",block:"start"});
  });
  document.getElementById("checkoutForm").addEventListener("submit", async event => {
    event.preventDefault();
    const submitBtn = document.getElementById("submitOrderBtn");
    const statusEl = document.getElementById("orderSubmitStatus");
    const customerName = document.getElementById("orderName").value.trim();
    const customerEmail = document.getElementById("orderEmail").value.trim();
    const customerPhone = document.getElementById("orderPhone").value.trim();
    const shippingAddress = document.getElementById("orderAddress").value.trim();
    const notes = document.getElementById("orderNotes").value.trim();

    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting order...";
    statusEl.textContent = "";

    try {
      const response = await apiFetch("/api/orders", {
        method: "POST",
        body: JSON.stringify({ customerName, customerEmail, customerPhone, shippingAddress, notes })
      });
      const order = response.order;
      const orderItems = order.items.map(item => `• ${item.productName} × ${item.quantity} — ${item.priceLabel}${item.customOptions?.summary ? ` (${item.customOptions.summary.join("; ")})` : ""}`).join("\n");
      const message = [ `Hello MindFull Photography, I submitted order enquiry ${order.orderNumber}:`, orderItems, "Estimated priced subtotal: ₹" + Number(order.totalAmount || 0).toLocaleString("en-IN"), "Name: " + order.customerName, "Email: " + order.customerEmail, "Phone: " + order.customerPhone, "Notes: " + (order.notes || "None"), "Please confirm final price, availability and ordering details." ].join("\n");
      cartState = { items: [], itemCount: 0, subtotal: 0, hasUnpricedItems: false };
      updateCartCount();
      statusEl.textContent = `Order enquiry ${order.orderNumber} saved to your account!`;
      document.getElementById("orderOutput").value = message;
      document.getElementById("orderMessage").hidden = false;
    } catch (error) {
      statusEl.textContent = error.message || "Could not submit order enquiry. Please try again.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit order enquiry";
    }
  });
  document.getElementById("copyOrder").addEventListener("click", async () => {
    const output=document.getElementById("orderOutput");
    try { await navigator.clipboard.writeText(output.value); document.getElementById("orderCopyStatus").textContent="Order enquiry copied. Send it through the official business contact channel."; }
    catch { output.select(); document.execCommand("copy"); document.getElementById("orderCopyStatus").textContent="Select and copy the order enquiry."; }
  });
}
document.addEventListener("click", async event => {
  const button=event.target.closest("[data-add-cart]");
  if (!button) return;
  if (!isSignedIn()) { requireSignIn(); return; }
  const original=button.textContent;
  button.disabled=true;
  button.textContent="Adding...";
  const added = await addToCart(button.dataset.addCart);
  if (added) {
    button.textContent="Added ✓";
    setTimeout(()=>{button.textContent=original;button.disabled=false;},1200);
  } else {
    button.textContent=original;
    button.disabled=false;
  }
});

function isSignedIn() {
  return Boolean(currentUser);
}

async function initAuthState() {
  try {
    const data = await apiFetch("/api/auth/me");
    currentUser = data?.authenticated ? data.user : null;
  } catch {
    currentUser = null;
  }
}

function requireSignIn() {
  const next = encodeURIComponent(location.pathname.split("/").pop() + location.search);
  location.href = "auth.html?mode=signup&next=" + next;
}

async function signOut() {
  try {
    await apiFetch("/api/auth/logout", { method: "POST" });
  } catch {
    // Clear local state regardless of network response.
  }
  currentUser = null;
  cartState = { items: [], itemCount: 0, subtotal: 0, hasUnpricedItems: false };
  location.reload();
}

function renderAccountBar() {
  const link = document.getElementById("headerAccountLink");
  if (!link) return;
  const existingAdminLink = document.getElementById("headerAdminLink");
  if (existingAdminLink) existingAdminLink.remove();

  if (isSignedIn()) {
    if (currentUser.role === "admin") {
      const adminLink = document.createElement("a");
      adminLink.id = "headerAdminLink";
      adminLink.className = "header-admin-link";
      adminLink.href = "admin.html";
      adminLink.textContent = "Admin";
      link.parentNode.insertBefore(adminLink, link);
    }

    const firstName = (currentUser.name || "").trim().split(/\s+/)[0];
    link.textContent = firstName ? `Sign out (${firstName})` : "Sign out";
    link.href = "#signout";
    link.addEventListener("click", event => {
      event.preventDefault();
      signOut();
    });
  } else {
    link.textContent = "Sign up / Log in";
    link.href = "auth.html?mode=signup";
  }
}

function renderAuthPage() {
  const root = document.getElementById("authPage");
  if (!root) return;

  const params = new URLSearchParams(location.search);
  const requestedNext = params.get("next") || "index.html";
  const nextUrl = new URL(requestedNext, location.href);
  const next = nextUrl.origin === location.origin && !requestedNext.startsWith("//")
    ? nextUrl.pathname.split("/").pop() + nextUrl.search + nextUrl.hash
    : "index.html";
  const initialMode = params.get("mode") === "login" ? "login" : "signup";

  root.innerHTML = `<div class="auth-card">
    <a class="auth-back" href="index.html">← Back to browsing</a>
    <p class="eyebrow">WELCOME TO MINDFULL</p><h1 id="authTitle">${initialMode === "signup" ? "Make room for memories." : "Welcome back."}</h1>
    <p class="auth-intro" id="authIntro">${initialMode === "signup" ? "Create an account to save your shopping bag and submit order enquiries." : "Sign in to continue shopping your favourite keepsakes."}</p>
    <div class="auth-tabs"><button type="button" data-auth-mode="signup" class="${initialMode === "signup" ? "active" : ""}">Sign up</button><button type="button" data-auth-mode="login" class="${initialMode === "login" ? "active" : ""}">Log in</button></div>
    <form id="accountForm">
      <label for="accountName" id="accountNameLabel" ${initialMode === "login" ? "hidden" : ""}>Your name</label>
      <input id="accountName" name="name" autocomplete="name" placeholder="Enter your name" ${initialMode === "login" ? "hidden" : "required"}>
      <label for="accountEmail">Email address</label><input id="accountEmail" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
      <label for="accountPassword">Password</label><input id="accountPassword" name="password" type="password" minlength="6" autocomplete="${initialMode === "signup" ? "new-password" : "current-password"}" placeholder="At least 6 characters" required>
      <button class="button button-dark auth-submit" type="submit" id="authSubmit">${initialMode === "signup" ? "Create account →" : "Log in →"}</button>
      <p class="auth-status" id="authStatus" aria-live="polite"></p>
    </form>
    <ul class="quick-points auth-demo-note"><li>Your bag and enquiries stay saved to your account</li><li>Passwords are securely hashed on the server</li><li>Sign in from any device with your email and password</li></ul>
  </div>`;

  let mode = initialMode;
  const form = document.getElementById("accountForm");
  const status = document.getElementById("authStatus");

  const setMode = nextMode => {
    mode = nextMode;
    const signup = mode === "signup";
    document.querySelectorAll("[data-auth-mode]").forEach(button => {
      button.classList.toggle("active", button.dataset.authMode === mode);
    });
    document.getElementById("authTitle").textContent = signup ? "Make room for memories." : "Welcome back.";
    document.getElementById("authIntro").textContent = signup
      ? "Create an account to save your shopping bag and submit order enquiries."
      : "Sign in to continue shopping your favourite keepsakes.";
    document.getElementById("accountNameLabel").hidden = !signup;
    document.getElementById("accountName").hidden = !signup;
    document.getElementById("accountName").required = signup;
    document.getElementById("accountPassword").autocomplete = signup ? "new-password" : "current-password";
    document.getElementById("accountPassword").placeholder = signup ? "At least 6 characters" : "Enter your password";
    document.getElementById("authSubmit").textContent = signup ? "Create account →" : "Log in →";
    status.textContent = "";
    status.classList.remove("is-error");
  };

  document.querySelectorAll("[data-auth-mode]").forEach(button => {
    button.addEventListener("click", () => setMode(button.dataset.authMode));
  });

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const name = document.getElementById("accountName").value.trim();
    const email = document.getElementById("accountEmail").value.trim().toLowerCase();
    const password = document.getElementById("accountPassword").value;

    status.classList.remove("is-error");
    if (password.length < 6) {
      status.textContent = "Please use a password with at least 6 characters.";
      status.classList.add("is-error");
      return;
    }

    const submit = document.getElementById("authSubmit");
    submit.disabled = true;
    submit.textContent = mode === "signup" ? "Creating account..." : "Checking details...";

    try {
      const endpoint = mode === "signup" ? "/api/auth/register" : "/api/auth/login";
      const payload = mode === "signup" ? { name, email, password } : { email, password };
      const data = await apiFetch(endpoint, {
        method: "POST",
        body: JSON.stringify(payload)
      });

      currentUser = data.user;
      location.href = next;
    } catch (error) {
      status.textContent = error.message || "Something went wrong. Please try again.";
      status.classList.add("is-error");
      if (error.status === 409 && mode === "signup") {
        setMode("login");
        status.textContent = error.message;
        status.classList.add("is-error");
      }
    } finally {
      submit.disabled = false;
      if (document.body.contains(submit)) {
        submit.textContent = mode === "signup" ? "Create account →" : "Log in →";
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", async () => {
  const homepage = document.getElementById("home");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (homepage && !prefersReducedMotion && "IntersectionObserver" in window) {
    const photoTargets = document.querySelectorAll("main img:not(.hero-slide), .hero-visual");
    const photoObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const photo = entry.target;
        photo.classList.add("photo-pop-in");
        photo.addEventListener("animationend", () => {
          photo.classList.remove("photo-pop-in", "is-photo-visible");
          photo.style.animationDelay = "";
        }, { once: true });
        requestAnimationFrame(() => photo.classList.add("is-photo-visible"));
        photoObserver.unobserve(photo);
      });
    }, { threshold: 0.15 });
    photoTargets.forEach((photo, index) => {
      photo.style.animationDelay = `${(index % 4) * 90}ms`;
      photoObserver.observe(photo);
    });
  }

  const header = document.getElementById("siteHeader");
  const footer = document.getElementById("siteFooter");
  if (header) header.innerHTML = headerMarkup;
  if (footer) footer.innerHTML = footerMarkup;
  renderTrustStrip();
  const menuToggle = document.getElementById("menuToggle");
  const primaryNav = document.getElementById("primaryNav");
  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", () => {
      const open = primaryNav.classList.toggle("is-open");
      menuToggle.classList.toggle("is-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
  }
  const year = document.getElementById("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  await initAuthState();
  renderAccountBar();
  renderAuthPage();
  await refreshCart();
  await Promise.all([
    renderCategory(),
    renderProduct(),
    renderCart(),
    initMemoriesGallery(),
    initReviewsSection()
  ]);
});

function formatDisplayDate(value) {
  if (!value) return "";
  const parsed = new Date(String(value).replace(" ", "T") + (String(value).includes("T") ? "" : "Z"));
  if (Number.isNaN(parsed.getTime())) return String(value);
  return parsed.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

function renderStarsString(rating) {
  const filled = Math.min(5, Math.max(0, Math.round(Number(rating) || 0)));
  return "★".repeat(filled) + "☆".repeat(5 - filled);
}

function getInitials(name) {
  const parts = String(name || "M").trim().split(/\s+/);
  return parts.slice(0, 2).map(p => p[0]?.toUpperCase() || "").join("") || "M";
}

function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (!modal) return;
  modal.hidden = true;
  if (!document.querySelector(".modal-backdrop:not([hidden])")) {
    document.body.style.overflow = "";
  }
}

document.addEventListener("click", event => {
  const closeBtn = event.target.closest("[data-close-modal]");
  if (closeBtn) {
    closeModal(closeBtn.dataset.closeModal);
    return;
  }
  const backdrop = event.target.classList?.contains("modal-backdrop") ? event.target : null;
  if (backdrop && backdrop.id) {
    closeModal(backdrop.id);
  }
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  const openModals = document.querySelectorAll(".modal-backdrop:not([hidden])");
  openModals.forEach(modal => closeModal(modal.id));
});

function bindImagePreview(inputId, previewId) {
  const input = document.getElementById(inputId);
  const preview = document.getElementById(previewId);
  if (!input || !preview) return;
  input.addEventListener("change", () => {
    const file = input.files && input.files[0];
    if (!file) {
      preview.hidden = true;
      preview.innerHTML = "";
      return;
    }
    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      preview.hidden = false;
      preview.innerHTML = '<p class="form-status is-error">Please choose a JPG, PNG, or WebP image.</p>';
      input.value = "";
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      preview.hidden = false;
      preview.innerHTML = '<p class="form-status is-error">Image must be 5 MB or smaller.</p>';
      input.value = "";
      return;
    }
    const url = URL.createObjectURL(file);
    preview.hidden = false;
    preview.innerHTML = `<img src="${url}" alt="Selected photograph preview">`;
  });
}

async function populateProductSelects() {
  const list = await loadCatalog();
  const optionsHtml = '<option value="">Choose a product or collection</option>' +
    list.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`).join("");
  ["memoryProduct", "reviewProduct"].forEach(id => {
    const select = document.getElementById(id);
    if (select) select.innerHTML = optionsHtml;
  });
}

async function initMemoriesGallery() {
  const grid = document.getElementById("memoriesGrid");
  if (!grid) return;

  let activeCategory = "all";
  let memoriesCache = [];

  async function loadAndRenderMemories(category = "all") {
    activeCategory = category;
    try {
      const query = category && category !== "all" ? `?category=${encodeURIComponent(category)}` : "";
      const data = await apiFetch(`/api/memories${query}`);
      memoriesCache = data.memories || [];

      if (!memoriesCache.length) {
        grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1;padding:40px 0;"><h3>No memories in this category yet</h3><p>Be the first to share a story for this occasion.</p></div>';
        return;
      }

      grid.innerHTML = memoriesCache.map(memory => `
        <article class="memory-card">
          <div class="memory-photo-wrap">
            <img src="${escapeHtml(memory.imagePath)}" alt="${escapeHtml(memory.title)} — ${escapeHtml(memory.customerName)}">
            <span class="memory-category-tag">${escapeHtml(memory.category)}</span>
          </div>
          <div class="memory-card-body">
            <div class="memory-card-top">
              <span class="memory-customer">${escapeHtml(memory.customerName)}</span>
              ${memory.isDemo ? '<span class="demo-badge">Demo Showcase</span>' : ''}
            </div>
            <h3>${escapeHtml(memory.title)}</h3>
            <p class="memory-desc">${escapeHtml(memory.description)}</p>
            <div class="memory-card-footer">
              <span class="memory-product-pill">${escapeHtml(memory.productName)}</span>
              <button class="view-story-btn" type="button" data-view-story="${memory.id}">View Story →</button>
            </div>
          </div>
        </article>
      `).join("");
    } catch {
      grid.innerHTML = '<p class="catalog-note">Could not load customer memories right now.</p>';
    }
  }

  async function loadMyMemories() {
    const box = document.getElementById("myMemoriesBox");
    if (!box || !isSignedIn()) return;
    try {
      const data = await apiFetch("/api/memories/mine");
      const list = data.memories || [];
      if (!list.length) {
        box.hidden = true;
        return;
      }
      box.hidden = false;
      box.innerHTML = `
        <h3>Your Submitted Memories</h3>
        <div class="submission-status-list">
          ${list.map(m => `
            <div class="submission-status-item">
              <div>
                <strong>${escapeHtml(m.title)}</strong>
                <span class="catalog-note" style="margin-left:8px;">${escapeHtml(m.category)} · ${escapeHtml(m.productName)}</span>
              </div>
              <span class="status-pill status-${escapeHtml(m.status)}">${escapeHtml(m.status)}</span>
            </div>
          `).join("")}
        </div>
      `;
    } catch {
      box.hidden = true;
    }
  }

  const filters = document.getElementById("memoryFilters");
  filters?.addEventListener("click", event => {
    const button = event.target.closest("[data-memory-category]");
    if (!button) return;
    filters.querySelectorAll("button").forEach(btn => {
      const active = btn === button;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    loadAndRenderMemories(button.dataset.memoryCategory);
  });

  grid.addEventListener("click", async event => {
    const btn = event.target.closest("[data-view-story]");
    if (!btn) return;
    const id = Number(btn.dataset.viewStory);
    let memory = memoriesCache.find(m => m.id === id);
    try {
      const res = await apiFetch(`/api/memories/${id}`);
      if (res?.memory) memory = res.memory;
    } catch {
      // Fallback to cached memory item if already loaded.
    }
    if (!memory) return;

    const modalBody = document.getElementById("storyModalBody");
    modalBody.innerHTML = `
      <img class="story-detail-photo" src="${escapeHtml(memory.imagePath)}" alt="${escapeHtml(memory.title)}">
      <p class="eyebrow">${escapeHtml(memory.category.toUpperCase())}</p>
      <h2 id="storyModalTitle">${escapeHtml(memory.title)}</h2>
      <div class="story-detail-meta">
        <span class="review-product-tag">By ${escapeHtml(memory.customerName)}</span>
        <span class="review-product-tag">${escapeHtml(memory.productName)}</span>
        ${memory.isDemo ? '<span class="demo-badge">Sample Showcase · Demo</span>' : ''}
        <span class="review-date">${escapeHtml(formatDisplayDate(memory.createdAt))}</span>
      </div>
      <p style="margin-bottom:20px;">${escapeHtml(memory.description)}</p>
      ${memory.productSlug ? `<a class="button button-dark" href="product.html?id=${encodeURIComponent(memory.productSlug)}">Explore ${escapeHtml(memory.productName)} ↗</a>` : ""}
    `;
    openModal("storyModal");
  });

  const shareBtn = document.getElementById("openShareMemoryBtn");
  shareBtn?.addEventListener("click", async () => {
    if (!isSignedIn()) {
      location.href = "auth.html?mode=login&next=" + encodeURIComponent("index.html#customer-memories");
      return;
    }
    await populateProductSelects();
    const nameInput = document.getElementById("memoryCustomerName");
    if (nameInput) nameInput.value = currentUser.name || "";
    document.getElementById("memoryFormStatus").textContent = "";
    document.getElementById("memoryFormStatus").classList.remove("is-error");
    openModal("memoryModal");
  });

  bindImagePreview("memoryPhoto", "memoryPhotoPreview");

  const form = document.getElementById("shareMemoryForm");
  form?.addEventListener("submit", async event => {
    event.preventDefault();
    const statusEl = document.getElementById("memoryFormStatus");
    const submitBtn = document.getElementById("submitMemoryBtn");
    const formData = new FormData(form);

    statusEl.classList.remove("is-error");
    statusEl.textContent = "";
    submitBtn.disabled = true;
    submitBtn.textContent = "Uploading memory...";

    try {
      const data = await apiFetch("/api/memories", {
        method: "POST",
        body: formData
      });
      statusEl.textContent = data.message || "Submitted for admin approval!";
      form.reset();
      document.getElementById("memoryCustomerName").value = currentUser?.name || "";
      const preview = document.getElementById("memoryPhotoPreview");
      if (preview) { preview.hidden = true; preview.innerHTML = ""; }
      await loadMyMemories();
      await loadAndRenderMemories(activeCategory);
    } catch (error) {
      statusEl.textContent = error.message || "Could not submit memory.";
      statusEl.classList.add("is-error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit memory for approval →";
    }
  });

  await Promise.all([loadAndRenderMemories("all"), loadMyMemories()]);
}

async function initReviewsSection() {
  const grid = document.getElementById("reviewsGrid");
  const summaryCard = document.getElementById("ratingSummaryCard");
  if (!grid || !summaryCard) return;

  async function loadAndRenderReviews() {
    try {
      const data = await apiFetch("/api/reviews");
      const reviews = data.reviews || [];
      const avg = Number(data.averageRating || 0);
      const total = Number(data.totalReviews || 0);
      const breakdown = data.ratingBreakdown || { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

      summaryCard.innerHTML = `
        <div class="rating-score-block">
          <span class="eyebrow">OVERALL RATING</span>
          <strong class="rating-big-score">${total > 0 ? avg.toFixed(1) : "—"}</strong>
          <div class="rating-stars" aria-label="Average rating ${avg} out of 5">${renderStarsString(avg)}</div>
          <span class="review-date">Based on ${total} approved review${total === 1 ? "" : "s"}</span>
        </div>
        <div class="rating-bars">
          ${[5, 4, 3, 2, 1].map(star => {
            const count = Number(breakdown[star] || 0);
            const pct = total > 0 ? Math.round((count / total) * 100) : 0;
            return `
              <div class="rating-bar-row">
                <span>${star} ★</span>
                <div class="rating-bar-track"><div class="rating-bar-fill" style="width:${pct}%"></div></div>
                <span>${count}</span>
              </div>
            `;
          }).join("")}
        </div>
      `;

      if (!reviews.length) {
        grid.innerHTML = '<div class="empty-state" style="grid-column:1/-1;padding:30px 0;"><h3>No reviews yet</h3><p>Share your experience after receiving your MindFull keepsake.</p></div>';
        return;
      }

      grid.innerHTML = reviews.map(review => `
        <article class="review-card">
          <div class="review-header">
            ${review.avatarUrl
              ? `<img class="review-avatar" src="${escapeHtml(review.avatarUrl)}" alt="${escapeHtml(review.customerName)}">`
              : `<div class="review-avatar review-avatar-initials" aria-hidden="true">${escapeHtml(getInitials(review.customerName))}</div>`}
            <div class="review-author-meta">
              <strong>${escapeHtml(review.customerName)}</strong>
              <span class="review-date">${escapeHtml(formatDisplayDate(review.createdAt))}</span>
            </div>
            ${review.isDemo ? '<span class="demo-badge">Demo Review</span>' : '<span class="status-pill status-approved">Customer</span>'}
          </div>
          <div class="review-rating-row">
            <span class="review-stars" aria-label="${review.rating} out of 5 stars">${renderStarsString(review.rating)}</span>
            <a class="review-product-tag" href="product.html?id=${encodeURIComponent(review.productSlug)}" style="text-decoration:none;">${escapeHtml(review.productName)}</a>
          </div>
          <p>${escapeHtml(review.reviewText)}</p>
          ${review.photoPath ? `<img class="review-photo-thumb" src="${escapeHtml(review.photoPath)}" alt="Customer keepsake photo for ${escapeHtml(review.productName)}">` : ""}
        </article>
      `).join("");
    } catch {
      grid.innerHTML = '<p class="catalog-note">Could not load customer reviews right now.</p>';
    }
  }

  async function loadMyReviews() {
    const box = document.getElementById("myReviewsBox");
    if (!box || !isSignedIn()) return;
    try {
      const data = await apiFetch("/api/reviews/mine");
      const list = data.reviews || [];
      if (!list.length) {
        box.hidden = true;
        return;
      }
      box.hidden = false;
      box.innerHTML = `
        <h3>Your Submitted Reviews</h3>
        <div class="submission-status-list">
          ${list.map(r => `
            <div class="submission-status-item">
              <div>
                <strong>${escapeHtml(r.productName)}</strong>
                <span class="review-stars" style="margin-left:8px;font-size:13px;">${renderStarsString(r.rating)}</span>
              </div>
              <span class="status-pill status-${escapeHtml(r.status)}">${escapeHtml(r.status)}</span>
            </div>
          `).join("")}
        </div>
      `;
    } catch {
      box.hidden = true;
    }
  }

  const starButtons = document.querySelectorAll("#reviewModal [data-star]");
  const ratingInput = document.getElementById("reviewRating");
  const starText = document.getElementById("starPickerText");

  function setSelectedRating(value) {
    const num = Math.min(5, Math.max(1, Number(value) || 5));
    if (ratingInput) ratingInput.value = String(num);
    if (starText) starText.textContent = `${num} out of 5 star${num === 1 ? "" : "s"}`;
    starButtons.forEach(btn => {
      const star = Number(btn.dataset.star);
      btn.classList.toggle("is-selected", star <= num);
    });
  }

  starButtons.forEach(btn => {
    btn.addEventListener("click", () => setSelectedRating(btn.dataset.star));
  });

  const writeBtn = document.getElementById("openWriteReviewBtn");
  writeBtn?.addEventListener("click", async () => {
    if (!isSignedIn()) {
      location.href = "auth.html?mode=login&next=" + encodeURIComponent("index.html#customer-reviews");
      return;
    }
    await populateProductSelects();
    const nameInput = document.getElementById("reviewCustomerName");
    if (nameInput) nameInput.value = currentUser.name || "";
    setSelectedRating(5);
    document.getElementById("reviewFormStatus").textContent = "";
    document.getElementById("reviewFormStatus").classList.remove("is-error");
    openModal("reviewModal");
  });

  bindImagePreview("reviewPhoto", "reviewPhotoPreview");

  const form = document.getElementById("writeReviewForm");
  form?.addEventListener("submit", async event => {
    event.preventDefault();
    const statusEl = document.getElementById("reviewFormStatus");
    const submitBtn = document.getElementById("submitReviewBtn");
    const formData = new FormData(form);

    statusEl.classList.remove("is-error");
    statusEl.textContent = "";
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting review...";

    try {
      const data = await apiFetch("/api/reviews", {
        method: "POST",
        body: formData
      });
      statusEl.textContent = data.message || "Submitted for admin approval!";
      form.reset();
      document.getElementById("reviewCustomerName").value = currentUser?.name || "";
      setSelectedRating(5);
      const preview = document.getElementById("reviewPhotoPreview");
      if (preview) { preview.hidden = true; preview.innerHTML = ""; }
      await loadMyReviews();
      await loadAndRenderReviews();
    } catch (error) {
      statusEl.textContent = error.message || "Could not submit review.";
      statusEl.classList.add("is-error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit review for approval →";
    }
  });

  await Promise.all([loadAndRenderReviews(), loadMyReviews()]);
}
