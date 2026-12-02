// MindFull Photography — category browsing and product enquiry interactions
const productImages = {
  album: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1000&q=85",
  frame: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=85",
  calendar: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=1000&q=85",
  polaroid: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85",
  combo: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1000&q=85"
};


// Distinct imagery for each Family Memories package.
const familyProductImages = {
  mini: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=85",
  memoryBox: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1000&q=85",
  portrait: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85",
  generations: "https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=1000&q=85",
  wall: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=85&sat=-35"
};


 
// Individual product photography for Dad's Little Princess.
const dadsPrincessImages = {
  frame: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=85",
  album: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1000&q=85",
  calendar: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85",
  memoryBox: "https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=1000&q=85",
  grand: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?auto=format&fit=crop&w=1000&q=85"
};

// Individual product photography for Teacher's Memories.
const teacherMemoryImages = {
  thankYou: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=85",
  tribute: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1000&q=85",
  album: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85",
  gratitude: "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=1000&q=85",
  yearbook: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85"
};


 
// Individual product photography for Memory Starter.
const memoryStarterImages = {
  littleMoments: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1000&q=85",
  everydayStories: "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1000&q=85",
  firstFrame: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85",
  photoDays: "https://images.unsplash.com/photo-1476231682828-37e571bc172f?auto=format&fit=crop&w=1000&q=85",
  miniAlbum: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1000&q=85"
};

// Individual product photography for Friends Forever.
const friendsForeverImages = {
  bestie: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85",
  squad: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=85",
  chapters: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1000&q=85",
  memoryWall: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1000&q=85",
  reunion: "https://images.unsplash.com/photo-1511988617509-a57c8a288659?auto=format&fit=crop&w=1000&q=85"
};

// Individual product photography for Timeless Memories.
const timelessMemoryImages = {
  classic: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1000&q=85",
  heirloom: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1000&q=85",
  gallery: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?auto=format&fit=crop&w=1000&q=85",
  legacy: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1000&q=85",
  printbox: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1000&q=85"
};

// Individual product photography for Department Chronicles.
const departmentChroniclesImages = {
  batchBook: "https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1000&q=85",
  farewell: "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1000&q=85",
  campus: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85",
  squad: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1000&q=85",
  finalBell: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1000&q=85"
};

// Individual product photography for Signature Collection.
const signatureCollectionImages = {
  luxeAlbum: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1000&q=85",
  grandKeepsake: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=1000&q=85",
  portraitSuite: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=1000&q=85",
  milestoneBox: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85",
  archive: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1000&q=85"
};

// Individual product photography for My Gang.
const myGangImages = {
  doubleFrame: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85",
  squadCelebration: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1000&q=85",
  polaroidParty: "https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=1000&q=85",
  roommates: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=85",
  roadTrip: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=85"
};

const products = [
  // Albums — catalogue page 2
  ...[
    ["80","A4",2199],["80","A3 Premium",2799],["80","Signature",3299],
    ["100","A4",2399],["100","A3 Premium",2999],["100","Signature",3499],
    ["150","A4",2999],["150","A3 Premium",3699],["150","Signature",4099],
    ["200","A4",3799],["200","A3 Premium",4399],["200","Signature",4799]
  ].map(([count,style,price]) => ({id:"album-"+count+"-"+style.toLowerCase().replaceAll(" ","-"),category:"albums",type:"album",name:count+" Photos · "+style+" Album",price,priceLabel:"₹"+price.toLocaleString("en-IN"),description:"A hardcover photo album for "+count+" photos in the "+style+" style.",details:["Photo count: "+count+" photos","Album style: "+style,"Catalogue price: ₹"+price.toLocaleString("en-IN")],image:productImages.album})),
  // Frames — catalogue page 3
  {id:"frame-12x8",category:"frames",type:"frame",name:"12 × 8 Photo Frame",price:399,priceLabel:"₹399",description:"A 12 × 8 frame to display a favourite photograph.",details:["Frame size: 12 × 8","Catalogue price: ₹399"],image:productImages.frame},
  {id:"frame-12x18",category:"frames",type:"frame",name:"12 × 18 Photo Frame",price:599,priceLabel:"₹599",description:"A larger 12 × 18 frame for a treasured photograph.",details:["Frame size: 12 × 18","Catalogue price: ₹599"],image:productImages.frame},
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

const headerMarkup = `<header class="site-header"><div class="container navbar"><a class="brand" href="index.html"><span class="brand-mark">M</span><span class="brand-copy"><strong>MINDFULL</strong><small>PHOTOGRAPHY</small></span></a><button class="menu-toggle" id="menuToggle" type="button" aria-label="Open navigation" aria-controls="primaryNav" aria-expanded="false"><span></span><span></span><span></span></button><nav class="nav-links" id="primaryNav"><a href="index.html">Home</a><a href="albums.html">Albums</a><a href="frames.html">Frames</a><a href="calendars.html">Calendars</a><a href="polaroids.html">Polaroids</a></nav><a class="cart-link" href="cart.html" aria-label="Shopping cart"><svg class="cart-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h8.9a2 2 0 0 0 1.9-1.4L22 8H6"/><circle cx="10" cy="20" r="1.2"/><circle cx="18" cy="20" r="1.2"/></svg><span id="cartCount">0</span></a><a class="header-cta" href="index.html#collections"><span class="header-cta-copy">Explore collections</span><span class="header-cta-icon" aria-hidden="true">↗</span></a><a class="header-account-link" id="headerAccountLink" href="auth.html?mode=signup">Sign up / Log in</a></div></header>`;
const footerMarkup = `<footer class="site-footer"><div class="container footer-main"><div class="footer-brand"><a class="brand brand-footer" href="index.html"><span class="brand-mark">M</span><span class="brand-copy"><strong>MINDFULL</strong><small>PHOTOGRAPHY</small></span></a><p>Creating Smiles.<br>Preserving Relationships.</p></div><div class="footer-column"><h3>Explore</h3><a href="index.html">Home</a><a href="albums.html">Albums</a><a href="frames.html">Frames</a><a href="combos.html">Combo collections</a></div><div class="footer-column"><h3>More products</h3><a href="calendars.html">Calendars</a><a href="polaroids.html">Polaroids</a></div><div class="footer-column"><h3>Ordering</h3><p>Choose a product and prepare an enquiry from its details page. Official contact details can be connected when provided.</p></div></div><div class="container footer-bottom"><p>© <span id="currentYear"></span> MindFull Photography. All rights reserved.</p><p>Made for memories. ♡</p></div></footer>`;

function productCard(product) {
  return `<article class="product-card"><a class="product-image" href="product.html?id=${encodeURIComponent(product.id)}"><img src="${product.image || productImages[product.type] || productImages.combo}" alt="${product.name}"><span class="product-label">${product.type === "combo" ? "COMBO COLLECTION" : product.category.toUpperCase()}</span></a><div class="product-details"><p class="product-category">${product.category.toUpperCase()}</p><h3>${product.name}</h3><div class="product-meta"><strong>${product.priceLabel}</strong><a href="product.html?id=${encodeURIComponent(product.id)}">View details <span>↗</span></a></div><button class="add-cart-button" type="button" data-add-cart="${product.id}">Add to bag +</button></div></article>`;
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

function renderCategory() {
  const filename = location.pathname.split("/").pop() || "index.html";
  const category = filename.replace(".html", "");
  const target = document.getElementById("categoryProducts");
  if (!target) return;
  const list = products.filter(p => p.category === category);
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
function renderProduct() {
  const root = document.getElementById("productDetail");
  if (!root) return;
  const id = new URLSearchParams(location.search).get("id");
  const product = products.find(item => item.id === id);
  if (!product) {
    root.innerHTML = '<div class="empty-state"><h1>Product not found</h1><p>Please return to a category and choose a product.</p><a class="button button-dark" href="index.html">Back to home</a></div>';
    return;
  }
  const price = product.priceLabel;
  root.innerHTML = `<a class="back-link" href="${product.category}.html">← Back to ${product.category === "combos" ? "combo collections" : product.category}</a><div class="detail-grid"><div class="detail-image"><img src="${product.image || productImages[product.type] || productImages.combo}" alt="${product.name}"></div><div class="detail-copy"><p class="eyebrow">${product.category.toUpperCase()}</p><h1>${product.name}</h1><p class="detail-price">${price}</p><p class="detail-description">${product.description}</p><h2>What's included</h2><ul class="detail-list">${product.details.map(line => `<li>${line}</li>`).join("")}</ul><div class="detail-actions"><button class="button button-dark" id="addDetailCart" type="button">Add to bag +</button><button class="button button-gold" id="showEnquiry" type="button">Enquire about this <span>→</span></button></div><ul class="quick-points catalog-note"><li>Preview your enquiry message</li><li>Copy it to your device</li><li>Send it through the business's official contact channel</li></ul></div></div><section class="enquiry-panel" id="enquiryPanel" hidden><div><p class="eyebrow">LET'S MAKE IT YOURS</p><h2>Prepare your enquiry</h2><ul class="quick-points"><li>Enter your name and phone number</li><li>Add customisation requests if needed</li><li>Copy and send your enquiry</li></ul></div><form id="enquiryForm"><label for="customerName">Your name</label><input id="customerName" name="customerName" required placeholder="Enter your name"><label for="customerPhone">Phone number</label><input id="customerPhone" name="customerPhone" required inputmode="tel" placeholder="Enter your phone number"><label for="customerNote">Additional details (optional)</label><textarea id="customerNote" name="customerNote" rows="3" placeholder="Customization, quantity or questions"></textarea><button class="button button-dark" type="submit">Prepare enquiry message</button></form><div class="prepared-message" id="preparedMessage" hidden><label for="messageOutput">Your enquiry message</label><textarea id="messageOutput" rows="7" readonly></textarea><button class="button button-gold" id="copyEnquiry" type="button">Copy enquiry</button><p id="copyStatus" class="catalog-note" aria-live="polite"></p></div></section>`;
  document.getElementById("addDetailCart").addEventListener("click", () => { addToCart(product.id); document.getElementById("addDetailCart").textContent = "Added to bag ✓"; });
  document.getElementById("showEnquiry").addEventListener("click", () => {
    if (!isSignedIn()) { requireSignIn(); return; }
    const panel = document.getElementById("enquiryPanel");
    panel.hidden = false;
    panel.scrollIntoView({behavior:"smooth",block:"start"});
  });
  document.getElementById("enquiryForm").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const message = [
      "Hello MindFull Photography, I would like to enquire about:",
      "Product: " + product.name,
      "Listed price: " + product.priceLabel,
      "Name: " + form.get("customerName"),
      "Phone: " + form.get("customerPhone"),
      "Additional details: " + (form.get("customerNote") || "Not specified")
    ].join("\n");
    document.getElementById("messageOutput").value = message;
    document.getElementById("preparedMessage").hidden = false;
  });
  document.getElementById("copyEnquiry").addEventListener("click", async () => {
    const output = document.getElementById("messageOutput");
    try { await navigator.clipboard.writeText(output.value); document.getElementById("copyStatus").textContent = "Enquiry copied. Send it through the official business contact channel."; }
    catch { output.select(); document.execCommand("copy"); document.getElementById("copyStatus").textContent = "Select and copy the enquiry message."; }
  });
}

function readCart() {
  try { return JSON.parse(localStorage.getItem("mindfullCart") || "[]"); }
  catch { return []; }
}
function saveCart(cart) {
  localStorage.setItem("mindfullCart", JSON.stringify(cart));
  updateCartCount();
}
function addToCart(productId) {
  if (!isSignedIn()) { requireSignIn(); return; }
  const product = products.find(item => item.id === productId);
  if (!product) return;
  const cart = readCart();
  const existing = cart.find(item => item.id === productId);
  if (existing) existing.quantity += 1;
  else cart.push({id:product.id, quantity:1});
  saveCart(cart);
}
function updateCartCount() {
  const count = readCart().reduce((sum,item) => sum + item.quantity, 0);
  document.querySelectorAll("#cartCount").forEach(node => node.textContent = count);
}
function renderTrustStrip() {
  const hero = document.querySelector(".page-hero");
  if (!hero || document.querySelector(".trust-strip")) return;
  hero.insertAdjacentHTML("afterend", `<section class="trust-strip"><div class="container trust-strip-grid"><div><strong>15 years</strong><span>Photography experience</span></div><div><strong>Made for memories</strong><span>Albums, frames and keepsakes</span></div><div><strong>Clear catalogue</strong><span>Product details and listed prices</span></div><div><strong>Personal enquiry</strong><span>Ask before confirming your order</span></div></div></section>`);
}
function renderCart() {
  const root = document.getElementById("cartPage");
  if (!root) return;
  if (!isSignedIn()) { root.innerHTML = `<div class="empty-state"><p class="eyebrow">MEMBERS CHECKOUT</p><h1>Sign in to continue.</h1><ul class="quick-points"><li>Browse all products without signing in</li><li>Sign up to add items to your bag</li><li>Prepare an order enquiry when ready</li></ul><a class="button button-dark" href="auth.html?mode=signup&next=cart.html">Sign up to continue →</a></div>`; return; }
  const cart = readCart();
  const items = cart.map(item => ({...item, product:products.find(p => p.id === item.id)})).filter(item => item.product);
  if (!items.length) {
    root.innerHTML = `<div class="empty-state"><p class="eyebrow">YOUR KEEPSAKES</p><h1>Your bag is waiting for a memory.</h1><p>Explore the collections and add something meaningful.</p><a class="button button-dark" href="combos.html">Explore collections →</a></div>`;
    return;
  }
  const total = items.reduce((sum,item) => sum + (item.product.price == null ? 0 : item.product.price * item.quantity), 0);
  const hasUnpriced = items.some(item => item.product.price == null);
  root.innerHTML = `<div class="cart-layout"><div><div class="listing-heading"><h1>Your shopping bag</h1><p>${items.reduce((n,item)=>n+item.quantity,0)} item(s)</p></div><div class="cart-items">${items.map(({product,quantity}) => `<article class="cart-item"><img src="${product.image || productImages[product.type] || productImages.combo}" alt="${product.name}"><div class="cart-item-copy"><p class="product-category">${product.category.toUpperCase()}</p><h2>${product.name}</h2><strong>${product.priceLabel}</strong><div class="quantity-control"><button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${quantity}</span><button type="button" data-quantity="${product.id}" data-change="1" aria-label="Increase quantity">+</button><button class="remove-item" type="button" data-remove="${product.id}">Remove</button></div></div><a class="cart-view-link" href="product.html?id=${encodeURIComponent(product.id)}">Details ↗</a></article>`).join("")}</div></div><aside class="cart-summary"><p class="eyebrow">ORDER SUMMARY</p><h2>Estimated total</h2><strong class="cart-total">₹${total.toLocaleString("en-IN")}</strong>${hasUnpriced ? '<ul class="quick-points catalog-note"><li>Some prices need confirmation</li><li>Unconfirmed prices are not included in the total</li></ul>' : ''}<ul class="quick-points catalog-note"><li>This is an enquiry, not a confirmed order</li><li>Availability and final price will be confirmed</li></ul><button class="button button-gold" id="prepareOrder" type="button">Prepare order enquiry →</button><a class="continue-link" href="combos.html">Continue exploring</a></aside></div><section class="checkout-panel" id="checkoutPanel" hidden><div><p class="eyebrow">ONE LAST STEP</p><h2>Prepare your order enquiry</h2><ul class="quick-points"><li>Enter your contact details</li><li>Review your order enquiry</li><li>Copy and send it to the business</li></ul></div><form id="checkoutForm"><label for="orderName">Your name</label><input id="orderName" required placeholder="Enter your name"><label for="orderPhone">Phone number</label><input id="orderPhone" required inputmode="tel" placeholder="Enter your phone number"><label for="orderNotes">Special instructions (optional)</label><textarea id="orderNotes" rows="3" placeholder="Photo preferences, quantities or questions"></textarea><button class="button button-dark" type="submit">Create order enquiry</button></form><div class="order-message" id="orderMessage" hidden><label for="orderOutput">Your order enquiry</label><textarea id="orderOutput" rows="12" readonly></textarea><button class="button button-gold" id="copyOrder" type="button">Copy order enquiry</button><p id="orderCopyStatus" class="catalog-note" aria-live="polite"></p></div></section>`;
  root.querySelectorAll("[data-quantity]").forEach(button => button.addEventListener("click", () => {
    const next = readCart().map(item => item.id === button.dataset.quantity ? {...item,quantity:item.quantity + Number(button.dataset.change)} : item).filter(item => item.quantity > 0);
    saveCart(next); renderCart();
  }));
  root.querySelectorAll("[data-remove]").forEach(button => button.addEventListener("click", () => { saveCart(readCart().filter(item => item.id !== button.dataset.remove)); renderCart(); }));
  document.getElementById("prepareOrder").addEventListener("click", () => {
    const panel = document.getElementById("checkoutPanel");
    panel.hidden = false;
    panel.scrollIntoView({behavior:"smooth",block:"start"});
  });
  document.getElementById("checkoutForm").addEventListener("submit", event => {
    event.preventDefault();
    const orderItems = items.map(({product,quantity}) => `• ${product.name} × ${quantity} — ${product.priceLabel}`).join("\n");
    const message = [ "Hello MindFull Photography, I would like to enquire about this order:", orderItems, "Estimated priced subtotal: ₹" + total.toLocaleString("en-IN"), "Name: " + document.getElementById("orderName").value, "Phone: " + document.getElementById("orderPhone").value, "Notes: " + (document.getElementById("orderNotes").value || "None"), "Please confirm final price, availability and ordering details." ].join("\n");
    document.getElementById("orderOutput").value=message;
    document.getElementById("orderMessage").hidden=false;
  });
  document.getElementById("copyOrder").addEventListener("click", async () => {
    const output=document.getElementById("orderOutput");
    try { await navigator.clipboard.writeText(output.value); document.getElementById("orderCopyStatus").textContent="Order enquiry copied. Send it through the official business contact channel."; }
    catch { output.select(); document.execCommand("copy"); document.getElementById("orderCopyStatus").textContent="Select and copy the order enquiry."; }
  });
}
document.addEventListener("click", event => {
  const button=event.target.closest("[data-add-cart]");
  if (!button) return;
  if (!isSignedIn()) { requireSignIn(); return; }
  addToCart(button.dataset.addCart);
  const original=button.textContent;
  button.textContent="Added ✓";
  button.disabled=true;
  setTimeout(()=>{button.textContent=original;button.disabled=false;},1200);
});



function isSignedIn() {
  return localStorage.getItem("mindfullSignedIn") === "true";
}

function readAccounts() {
  try {
    const accounts = JSON.parse(localStorage.getItem("mindfullAccounts") || "[]");
    return Array.isArray(accounts) ? accounts : [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts) {
  localStorage.setItem("mindfullAccounts", JSON.stringify(accounts));
}

async function hashPassword(password) {
  if (!window.crypto || !crypto.subtle) {
    throw new Error("Secure password hashing is unavailable in this browser. Open the site using localhost or HTTPS.");
  }
  const bytes = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}

function requireSignIn() {
  const next = encodeURIComponent(location.pathname.split("/").pop() + location.search);
  location.href = "auth.html?mode=signup&next=" + next;
}

function signOut() {
  localStorage.removeItem("mindfullSignedIn");
  localStorage.removeItem("mindfullUserEmail");
  localStorage.removeItem("mindfullUserName");
  location.reload();
}

function renderAccountBar() {
  const link = document.getElementById("headerAccountLink");
  if (!link) return;
  if (isSignedIn()) {
    link.textContent = "Sign out";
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
    <p class="auth-intro" id="authIntro">${initialMode === "signup" ? "Create an account to add keepsakes to your bag and prepare an order enquiry." : "Sign in to continue shopping your favourite keepsakes."}</p>
    <div class="auth-tabs"><button type="button" data-auth-mode="signup" class="${initialMode === "signup" ? "active" : ""}">Sign up</button><button type="button" data-auth-mode="login" class="${initialMode === "login" ? "active" : ""}">Log in</button></div>
    <form id="accountForm">
      <label for="accountName" id="accountNameLabel" ${initialMode === "login" ? "hidden" : ""}>Your name</label>
      <input id="accountName" name="name" autocomplete="name" placeholder="Enter your name" ${initialMode === "login" ? "hidden" : "required"}>
      <label for="accountEmail">Email address</label><input id="accountEmail" name="email" type="email" autocomplete="email" placeholder="you@example.com" required>
      <label for="accountPassword">Password</label><input id="accountPassword" name="password" type="password" minlength="6" autocomplete="${initialMode === "signup" ? "new-password" : "current-password"}" placeholder="At least 6 characters" required>
      <button class="button button-dark auth-submit" type="submit" id="authSubmit">${initialMode === "signup" ? "Create account →" : "Log in →"}</button>
      <p class="auth-status" id="authStatus" aria-live="polite"></p>
    </form>
    <ul class="quick-points auth-demo-note"><li>Demo account stays in this browser only</li><li>Use the same device to sign in again</li><li>Not for real customer accounts or payments</li></ul>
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
      ? "Create an account to add keepsakes to your bag and prepare an order enquiry."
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
      const accounts = readAccounts();
      const existing = accounts.find(account => account.email === email);

      if (mode === "signup") {
        if (existing) {
          status.textContent = "An account with this email already exists. Please log in instead.";
          status.classList.add("is-error");
          setMode("login");
          return;
        }

        const passwordHash = await hashPassword(password);
        accounts.push({
          name,
          email,
          passwordHash,
          createdAt: new Date().toISOString()
        });
        saveAccounts(accounts);
      } else {
        if (!existing) {
          status.textContent = "No account found for this email on this browser. Please sign up first.";
          status.classList.add("is-error");
          return;
        }

        const passwordHash = await hashPassword(password);
        if (passwordHash !== existing.passwordHash) {
          status.textContent = "The password is incorrect. Please try again.";
          status.classList.add("is-error");
          return;
        }
      }

      const account = mode === "signup" ? accounts.find(item => item.email === email) : existing;
      localStorage.setItem("mindfullSignedIn", "true");
      localStorage.setItem("mindfullUserEmail", account.email);
      localStorage.setItem("mindfullUserName", account.name || "");
      location.href = next;
    } catch (error) {
      status.textContent = error.message || "Something went wrong. Please try again.";
      status.classList.add("is-error");
    } finally {
      submit.disabled = false;
      if (document.body.contains(submit)) {
        submit.textContent = mode === "signup" ? "Create account →" : "Log in →";
      }
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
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
  renderAccountBar();
  renderAuthPage();
  updateCartCount();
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
  renderCategory();
  renderProduct();
  renderCart();
});
