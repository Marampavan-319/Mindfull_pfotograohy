const productImages = {
  album: "assets/images/collections/photo-albums.jpg",
  albumPremium: "assets/images/memory-banner.jpg",
  albumSignature: "assets/images/memories/memory-starter.jpg",
  frameTable: "assets/images/collections/photo-frames.jpg",
  frameWall: "assets/images/collections/photo-frames-wall.jpg",
  calendar: "assets/images/collections/photo-calendars.jpg",
  polaroid: "assets/images/collections/polaroids.jpg",
  combo: "assets/images/collections/combo-bundle.jpg"
};

const familyProductImages = {
  mini: "assets/images/memories/family-memories.jpg",
  memoryBox: "assets/images/demo/memory-family.jpg",
  portrait: "assets/images/memories/family-memories.jpg",
  generations: "assets/images/demo/memory-family.jpg",
  wall: "assets/images/collections/photo-frames-wall.jpg"
};

const dadsPrincessImages = {
  frame: "assets/images/memories/dads-little-princess.jpg",
  album: "assets/images/memories/dads-little-princess.jpg",
  calendar: "assets/images/collections/photo-calendars.jpg",
  memoryBox: "assets/images/memories/dads-little-princess.jpg",
  grand: "assets/images/hero-keepsakes.jpg"
};

const teacherMemoryImages = {
  thankYou: "assets/images/memories/teachers-memories.jpg",
  tribute: "assets/images/memories/teachers-memories.jpg",
  album: "assets/images/collections/photo-albums.jpg",
  gratitude: "assets/images/collections/photo-frames.jpg",
  yearbook: "assets/images/memories/teachers-memories.jpg"
};

const memoryStarterImages = {
  littleMoments: "assets/images/memories/memory-starter.jpg",
  everydayStories: "assets/images/collections/combo-bundle.jpg",
  firstFrame: "assets/images/collections/photo-frames.jpg",
  photoDays: "assets/images/collections/photo-calendars.jpg",
  miniAlbum: "assets/images/collections/photo-albums.jpg"
};

const friendsForeverImages = {
  bestie: "assets/images/memories/friends-forever.jpg",
  squad: "assets/images/memories/my-gang.jpg",
  chapters: "assets/images/memories/friends-forever.jpg",
  memoryWall: "assets/images/collections/photo-frames-wall.jpg",
  reunion: "assets/images/demo/memory-birthday.jpg"
};

const timelessMemoryImages = {
  classic: "assets/images/memories/timeless-memories.jpg",
  heirloom: "assets/images/demo/memory-wedding.jpg",
  gallery: "assets/images/collections/photo-frames-wall.jpg",
  legacy: "assets/images/memories/timeless-memories.jpg",
  printbox: "assets/images/hero-keepsakes.jpg"
};

const departmentChroniclesImages = {
  batchBook: "assets/images/memories/department-chronicles.jpg",
  farewell: "assets/images/demo/memory-college.jpg",
  campus: "assets/images/memories/my-gang.jpg",
  squad: "assets/images/memories/department-chronicles.jpg",
  finalBell: "assets/images/demo/memory-college.jpg"
};

const signatureCollectionImages = {
  luxeAlbum: "assets/images/hero-keepsakes.jpg",
  grandKeepsake: "assets/images/memories/signature-collection.jpg",
  portraitSuite: "assets/images/collections/combo-bundle.jpg",
  milestoneBox: "assets/images/memory-banner.jpg",
  archive: "assets/images/collections/photo-albums.jpg"
};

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

const catalogProducts = [
  ...[
    ["80", "A4", 2199], ["80", "A3 Premium", 2799], ["80", "Signature", 3299],
    ["100", "A4", 2399], ["100", "A3 Premium", 2999], ["100", "Signature", 3499],
    ["150", "A4", 2999], ["150", "A3 Premium", 3699], ["150", "Signature", 4099],
    ["200", "A4", 3799], ["200", "A3 Premium", 4399], ["200", "Signature", 4799]
  ].map(([count, style, price]) => ({
    id: "album-" + count + "-" + style.toLowerCase().replaceAll(" ", "-"),
    category: "albums",
    type: "album",
    group: null,
    name: count + " Photos · " + style + " Album",
    price,
    priceLabel: "₹" + price.toLocaleString("en-IN"),
    description: "A hardcover photo album for " + count + " photos in the " + style + " style.",
    details: ["Photo count: " + count + " photos", "Album style: " + style, "Catalogue price: ₹" + price.toLocaleString("en-IN")],
    image: getAlbumImage(style)
  })),
  { id: "frame-12x8", category: "frames", type: "frame", group: null, name: "12 × 8 Photo Frame", price: 399, priceLabel: "₹399", description: "A 12 × 8 frame to display a favourite photograph.", details: ["Frame size: 12 × 8", "Catalogue price: ₹399"], image: productImages.frameTable },
  { id: "frame-12x18", category: "frames", type: "frame", group: null, name: "12 × 18 Photo Frame", price: 599, priceLabel: "₹599", description: "A larger 12 × 18 frame for a treasured photograph.", details: ["Frame size: 12 × 18", "Catalogue price: ₹599"], image: productImages.frameWall },
  { id: "calendar-3-page", category: "calendars", type: "calendar", group: null, name: "3-Page Photo Calendar", price: 349, priceLabel: "₹349", description: "A three-page calendar featuring your selected photographs.", details: ["Format: 3-page calendar", "Catalogue price: ₹349"], image: productImages.calendar },
  { id: "calendar-6-page", category: "calendars", type: "calendar", group: null, name: "6-Page Photo Calendar", price: 649, priceLabel: "₹649", description: "A six-page calendar featuring your selected photographs.", details: ["Format: 6-page calendar", "Catalogue price: ₹649"], image: productImages.calendar },
  { id: "polaroid-10", category: "polaroids", type: "polaroid", group: null, name: "10 Polaroid Photos", price: null, priceLabel: "Price to confirm", description: "A set of ten Polaroid-style photo prints.", details: ["Quantity: 10 Polaroid photos", "The catalogue displays both ₹99 and ₹100. Please confirm the current price."], image: productImages.polaroid },
  { id: "polaroid-20", category: "polaroids", type: "polaroid", group: null, name: "20 Polaroid Photos", price: null, priceLabel: "Included in selected combos", description: "A set of twenty Polaroid-style photo prints, listed as part of selected combo packages.", details: ["Quantity: 20 Polaroid photos", "Standalone price is not listed in the catalogue."], image: productImages.polaroid },
  { id: "family-mini", category: "combos", type: "combo", group: "family", name: "Family Mini Moments", price: 899, priceLabel: "₹899", description: "A cheerful starter set for a favourite family photograph and everyday memories.", details: ["1 × 12 × 8 family photo frame", "1 × 3-page personalised photo calendar", "5 Polaroid-style photo prints", "Best for a small family gift"], image: familyProductImages.mini },
  { id: "family-memories", category: "combos", type: "combo", group: "family", name: "Family Memory Box", price: 2499, priceLabel: "₹2,499", description: "A fuller family keepsake set with an album, display frame and photo calendar.", details: ["1 × 80-photo A4 album", "1 × 12 × 18 family portrait frame", "1 × 6-page personalised photo calendar", "10 Polaroid-style photo prints", "Best for birthdays and family celebrations"], image: familyProductImages.memoryBox },
  { id: "memory-starter-1", category: "combos", type: "combo", group: "occasion", name: "Memory Starter · Little Moments", price: 749, priceLabel: "₹749", description: "A simple first keepsake set for a few favourite photographs.", details: ["1 × 12 × 8 tabletop photo frame", "1 × 3-page photo calendar", "Personalise with your own photographs"], image: memoryStarterImages.littleMoments },
  { id: "memory-starter-2", category: "combos", type: "combo", group: "occasion", name: "Memory Starter · Everyday Stories", price: 1099, priceLabel: "₹1,099", description: "A starter collection with extra photo prints to share and display.", details: ["1 × 12 × 8 photo frame", "1 × 3-page photo calendar", "10 Polaroid-style photo prints", "A thoughtful gift for a friend or family member"], image: memoryStarterImages.everydayStories },
  { id: "friends-forever-1", category: "combos", type: "combo", group: "friends", name: "Friends Forever · Bestie Set", price: 999, priceLabel: "₹999", description: "A friendship keepsake made for the photographs that always make you smile.", details: ["1 × 12 × 8 friendship photo frame", "1 × 3-page photo calendar", "10 Polaroid-style photo prints", "Ideal for a best-friend surprise"], image: friendsForeverImages.bestie },
  { id: "friends-forever-2", category: "combos", type: "combo", group: "friends", name: "Friends Forever · The Whole Squad", price: 1799, priceLabel: "₹1,799", description: "A bigger shared-memory set for a close group of friends.", details: ["1 × 12 × 18 group photo frame", "1 × 6-page photo calendar", "20 Polaroid-style photo prints", "Room for group pictures and individual moments"], image: friendsForeverImages.squad },
  { id: "teachers-memories-1", category: "combos", type: "combo", group: "occasion", name: "Teacher's Memories · Thank You", price: 899, priceLabel: "₹899", description: "A warm thank-you keepsake for a teacher who made a difference.", details: ["1 × 12 × 8 appreciation photo frame", "1 × 3-page photo calendar", "10 Polaroid-style class photographs", "Suitable for an individual teacher gift"], image: teacherMemoryImages.thankYou },
  { id: "teachers-memories-2", category: "combos", type: "combo", group: "occasion", name: "Teacher's Memories · Class Tribute", price: 1599, priceLabel: "₹1,599", description: "A class memory collection to celebrate a teacher and an unforgettable year.", details: ["1 × 12 × 18 class photograph frame", "1 × 80-photo A4 album", "1 × 3-page photo calendar", "A keepsake for class or farewell celebrations"], image: teacherMemoryImages.tribute },
  { id: "timeless-1", category: "combos", type: "combo", group: "premium", name: "Timeless Memories · Classic", price: 2899, priceLabel: "₹2,899", description: "A classic collection that brings printed photographs together in one place.", details: ["1 × 80-photo A4 album", "1 × 12 × 8 display frame", "1 × 6-page photo calendar", "10 Polaroid-style photo prints"], image: timelessMemoryImages.classic },
  { id: "timeless-2", category: "combos", type: "combo", group: "premium", name: "Timeless Memories · Heirloom", price: 3899, priceLabel: "₹3,899", description: "A premium keepsake set for preserving a larger collection of special moments.", details: ["1 × 150-photo A3 Premium album", "1 × 12 × 18 display frame", "1 × 6-page photo calendar", "20 Polaroid-style photo prints"], image: timelessMemoryImages.heirloom },
  { id: "department-1", category: "combos", type: "combo", group: "occasion", name: "Department Chronicles · Batch Book", price: 2999, priceLabel: "₹2,999", description: "A batch-focused collection for department days, events and campus friendships.", details: ["1 × 100-photo A4 album", "1 × 12 × 18 department group frame", "10 Polaroid-style event prints", "Great for class and department memories"], image: departmentChroniclesImages.batchBook },
  { id: "department-2", category: "combos", type: "combo", group: "occasion", name: "Department Chronicles · Farewell Edition", price: 3599, priceLabel: "₹3,599", description: "A larger farewell keepsake for the photographs and people of your college years.", details: ["1 × 150-photo A4 album", "1 × 12 × 8 group photo frame", "1 × 6-page photo calendar", "20 Polaroid-style farewell prints"], image: departmentChroniclesImages.farewell },
  { id: "signature-1", category: "combos", type: "combo", group: "premium", name: "Signature Collection · Luxe Album", price: 4299, priceLabel: "₹4,299", description: "A refined premium album set with a calendar to revisit your favourite moments.", details: ["1 × 100-photo A3 Premium album", "1 × 6-page photo calendar", "1 × 12 × 8 coordinating frame", "Premium presentation for milestone occasions"], image: signatureCollectionImages.luxeAlbum },
  { id: "signature-2", category: "combos", type: "combo", group: "premium", name: "Signature Collection · Grand Keepsake", price: 5199, priceLabel: "₹5,199", description: "The larger signature set, designed around a premium album and statement frame.", details: ["1 × 200-photo Signature album", "1 × 12 × 18 statement photo frame", "1 × 6-page photo calendar", "20 Polaroid-style photo prints"], image: signatureCollectionImages.grandKeepsake },
  { id: "my-gang-1", category: "combos", type: "combo", group: "friends", name: "My Gang · Double Frame", price: 999, priceLabel: "₹999", description: "A compact set for two favourite group photos and shared memories.", details: ["2 × 12 × 8 photo frames", "10 Polaroid-style group prints", "Great for roommates and close friends"], image: myGangImages.doubleFrame },
  { id: "my-gang-2", category: "combos", type: "combo", group: "friends", name: "My Gang · Squad Celebration", price: 2199, priceLabel: "₹2,199", description: "A celebration pack for a whole squad, with multiple ways to display your memories.", details: ["3 × 12 × 8 photo frames", "1 × 3-page photo calendar", "20 Polaroid-style group prints", "Ideal for birthdays, reunions and farewells"], image: myGangImages.squadCelebration },
  { id: "family-portrait-story", category: "combos", type: "combo", group: "family", name: "Family Portrait Story", price: 1399, priceLabel: "₹1,399", description: "A personalised display set for a favourite family portrait and the moments around it.", details: ["1 × 12 × 18 family portrait frame", "1 × 3-page photo calendar", "10 Polaroid-style family prints", "Personalise with your own photographs"], image: familyProductImages.portrait },
  { id: "family-generations-album", category: "combos", type: "combo", group: "family", name: "Generations Keepsake Album", price: 3199, priceLabel: "₹3,199", description: "A photo-led keepsake package for bringing family generations and celebrations together.", details: ["1 × 100-photo A3 Premium album", "1 × 12 × 8 tabletop frame", "20 Polaroid-style family prints", "Designed for family milestones and reunions"], image: familyProductImages.generations },
  { id: "family-wall-moments", category: "combos", type: "combo", group: "family", name: "Family Wall of Moments", price: 1899, priceLabel: "₹1,899", description: "A coordinated set for displaying family photographs at home and keeping a few prints close.", details: ["2 × 12 × 8 photo frames", "1 × 6-page photo calendar", "10 Polaroid-style prints", "A mix of wall display and desk keepsakes"], image: familyProductImages.wall },
  { id: "starter-first-frame", category: "combos", type: "combo", group: "occasion", name: "Memory Starter · First Frame", price: 599, priceLabel: "₹599", description: "A simple first keepsake for one meaningful photograph and a few matching prints.", details: ["1 × 12 × 8 photo frame", "5 Polaroid-style photo prints", "Choose a favourite photo for the frame", "A compact starter gift"], image: memoryStarterImages.firstFrame },
  { id: "starter-photo-days", category: "combos", type: "combo", group: "occasion", name: "Memory Starter · Photo Days", price: 1299, priceLabel: "₹1,299", description: "A small collection for turning everyday photographs into a calendar and shareable prints.", details: ["1 × 6-page photo calendar", "1 × 12 × 8 photo frame", "15 Polaroid-style photo prints", "Personalise with everyday moments"], image: memoryStarterImages.photoDays },
  { id: "starter-album-bundle", category: "combos", type: "combo", group: "occasion", name: "Memory Starter · Mini Album Bundle", price: 1699, priceLabel: "₹1,699", description: "An entry-level album package for a curated set of favourite memories.", details: ["1 × 80-photo A4 album", "1 × 12 × 8 display frame", "5 Polaroid-style photo prints", "Suitable for a birthday or personal keepsake"], image: memoryStarterImages.miniAlbum },
  { id: "friends-forever-scrapbook", category: "combos", type: "combo", group: "friends", name: "Friends Forever · Shared Chapters", price: 2299, priceLabel: "₹2,299", description: "A friendship album package for the trips, celebrations and everyday stories you share.", details: ["1 × 80-photo A4 album", "1 × 12 × 8 friendship frame", "15 Polaroid-style group prints", "Made for shared photographs and inside jokes"], image: friendsForeverImages.chapters },
  { id: "friends-forever-memory-wall", category: "combos", type: "combo", group: "friends", name: "Friends Forever · Memory Wall", price: 1499, priceLabel: "₹1,499", description: "A display-focused friendship set for a room, shared flat or favourite hangout.", details: ["2 × 12 × 18 group photo frames", "1 × 3-page photo calendar", "5 Polaroid-style prints", "Choose two favourite squad photographs"], image: friendsForeverImages.memoryWall },
  { id: "friends-forever-reunion", category: "combos", type: "combo", group: "friends", name: "Friends Forever · Reunion Pack", price: 2599, priceLabel: "₹2,599", description: "A reunion package for bringing old friends together through printed photographs.", details: ["1 × 100-photo A4 album", "1 × 12 × 18 group frame", "20 Polaroid-style reunion prints", "A keepsake for meetups and reunions"], image: friendsForeverImages.reunion },
  { id: "teachers-memories-class-album", category: "combos", type: "combo", group: "occasion", name: "Teacher’s Memories · Class Album", price: 2499, priceLabel: "₹2,499", description: "A class album package to preserve classroom moments, celebrations and student messages.", details: ["1 × 100-photo A4 album", "1 × 12 × 8 appreciation frame", "10 Polaroid-style class prints", "Suitable for a class presentation"], image: teacherMemoryImages.album },
  { id: "teachers-memories-gratitude", category: "combos", type: "combo", group: "occasion", name: "Teacher’s Memories · Gratitude Set", price: 1199, priceLabel: "₹1,199", description: "A thoughtful appreciation set with a framed photograph and a collection of class memories.", details: ["1 × 12 × 18 appreciation frame", "1 × 3-page photo calendar", "10 Polaroid-style class prints", "Personalise with a class photo"], image: teacherMemoryImages.gratitude },
  { id: "teachers-memories-yearbook", category: "combos", type: "combo", group: "occasion", name: "Teacher’s Memories · Yearbook Edition", price: 3299, priceLabel: "₹3,299", description: "A larger class keepsake package for a memorable academic year or farewell.", details: ["1 × 150-photo A4 album", "1 × 12 × 18 class frame", "1 × 6-page photo calendar", "15 Polaroid-style event prints"], image: teacherMemoryImages.yearbook },
  { id: "timeless-memories-gallery", category: "combos", type: "combo", group: "premium", name: "Timeless Memories · Gallery Set", price: 3499, priceLabel: "₹3,499", description: "A premium display package that pairs a large album with coordinated photo frames.", details: ["1 × 100-photo A3 Premium album", "2 × 12 × 8 display frames", "1 × 3-page photo calendar", "10 Polaroid-style prints"], image: timelessMemoryImages.gallery },
  { id: "timeless-memories-legacy", category: "combos", type: "combo", group: "premium", name: "Timeless Memories · Legacy Edition", price: 4699, priceLabel: "₹4,699", description: "A substantial keepsake collection for anniversaries, milestone birthdays and family stories.", details: ["1 × 200-photo A3 Premium album", "1 × 12 × 18 statement frame", "1 × 6-page photo calendar", "15 Polaroid-style prints"], image: timelessMemoryImages.legacy },
  { id: "timeless-memories-printbox", category: "combos", type: "combo", group: "premium", name: "Timeless Memories · Print & Display", price: 2199, priceLabel: "₹2,199", description: "A balanced album-and-display package for preserving and showing selected photographs.", details: ["1 × 80-photo A3 Premium album", "1 × 12 × 18 display frame", "20 Polaroid-style photo prints", "A practical mix of album and display formats"], image: timelessMemoryImages.printbox },
  { id: "department-chronicles-campus", category: "combos", type: "combo", group: "occasion", name: "Department Chronicles · Campus Years", price: 2799, priceLabel: "₹2,799", description: "A college-life collection for department events, classroom memories and campus friendships.", details: ["1 × 100-photo A4 album", "1 × 12 × 18 department frame", "1 × 3-page photo calendar", "10 Polaroid-style campus prints"], image: departmentChroniclesImages.campus },
  { id: "department-chronicles-squad", category: "combos", type: "combo", group: "occasion", name: "Department Chronicles · Class Squad", price: 1999, priceLabel: "₹1,999", description: "A group-focused keepsake package for classmates who want to display their favourite moments.", details: ["2 × 12 × 18 group photo frames", "1 × 3-page photo calendar", "15 Polaroid-style event prints", "Ideal for a classroom or shared space"], image: departmentChroniclesImages.squad },
  { id: "department-chronicles-signoff", category: "combos", type: "combo", group: "occasion", name: "Department Chronicles · Final Bell", price: 4199, priceLabel: "₹4,199", description: "A farewell-focused package for preserving the people, events and memories of a graduating batch.", details: ["1 × 200-photo A4 album", "1 × 12 × 18 batch frame", "1 × 6-page photo calendar", "20 Polaroid-style farewell prints"], image: departmentChroniclesImages.finalBell },
  { id: "signature-collection-portrait", category: "combos", type: "combo", group: "premium", name: "Signature Collection · Portrait Suite", price: 3799, priceLabel: "₹3,799", description: "A polished portrait package combining a premium album with a statement display frame.", details: ["1 × 100-photo A3 Premium album", "1 × 12 × 18 portrait frame", "1 × 6-page photo calendar", "10 Polaroid-style prints"], image: signatureCollectionImages.portraitSuite },
  { id: "signature-collection-milestone", category: "combos", type: "combo", group: "premium", name: "Signature Collection · Milestone Box", price: 5799, priceLabel: "₹5,799", description: "A larger signature package for weddings, anniversaries and important life milestones.", details: ["1 × 200-photo Signature album", "2 × 12 × 18 photo frames", "1 × 6-page photo calendar", "20 Polaroid-style milestone prints"], image: signatureCollectionImages.milestoneBox },
  { id: "signature-collection-archive", category: "combos", type: "combo", group: "premium", name: "Signature Collection · The Archive", price: 4999, priceLabel: "₹4,999", description: "A premium archival-style package for keeping an extensive set of photographs together.", details: ["1 × 150-photo Signature album", "1 × 12 × 18 display frame", "2 × 3-page photo calendars", "20 Polaroid-style prints"], image: signatureCollectionImages.archive },
  { id: "my-gang-polaroid-party", category: "combos", type: "combo", group: "friends", name: "My Gang · Polaroid Party", price: 1299, priceLabel: "₹1,299", description: "A print-heavy package for sharing squad photos at parties, trips and get-togethers.", details: ["30 Polaroid-style group prints", "1 × 12 × 8 group photo frame", "1 × 3-page photo calendar", "Great for a birthday or get-together"], image: myGangImages.polaroidParty },
  { id: "my-gang-roommates", category: "combos", type: "combo", group: "friends", name: "My Gang · Roommates Edition", price: 1899, priceLabel: "₹1,899", description: "A shared-room keepsake set for roommates and close friends living together.", details: ["2 × 12 × 8 photo frames", "1 × 80-photo A4 album", "10 Polaroid-style prints", "A mix of personal and group memories"], image: myGangImages.roommates },
  { id: "my-gang-roadtrip", category: "combos", type: "combo", group: "friends", name: "My Gang · Road Trip Stories", price: 2399, priceLabel: "₹2,399", description: "A travel-memory package for the places, people and funny moments from your group trips.", details: ["1 × 100-photo A4 album", "1 × 12 × 18 group frame", "1 × 3-page photo calendar", "15 Polaroid-style travel prints"], image: myGangImages.roadTrip },
  { id: "dads-little-princess-frame", category: "combos", type: "combo", group: "dads-little-princess", name: "Dad’s Little Princess · Forever Frame", price: 799, priceLabel: "₹799", description: "A sweet framed keepsake for a favourite father-and-daughter photograph.", details: ["1 × 12 × 18 personalised photo frame", "5 Polaroid-style matching prints", "Add a short name or message", "A thoughtful birthday or Father’s Day gift"], image: dadsPrincessImages.frame },
  { id: "dads-little-princess-album", category: "combos", type: "combo", group: "dads-little-princess", name: "Dad’s Little Princess · Little Story Album", price: 1899, priceLabel: "₹1,899", description: "A compact photo album for the little adventures, celebrations and everyday moments shared with dad.", details: ["1 × 80-photo A4 album", "1 × 12 × 8 tabletop frame", "5 Polaroid-style prints", "Personalise with father-and-daughter photographs"], image: dadsPrincessImages.album },
  { id: "dads-little-princess-calendar", category: "combos", type: "combo", group: "dads-little-princess", name: "Dad’s Little Princess · Days with Dad", price: 1199, priceLabel: "₹1,199", description: "A photo calendar that brings a favourite father-and-daughter memory to every season.", details: ["1 × 6-page personalised photo calendar", "1 × 12 × 8 photo frame", "10 Polaroid-style prints", "Choose photographs for the calendar pages"], image: dadsPrincessImages.calendar },
  { id: "dads-little-princess-memory-box", category: "combos", type: "combo", group: "dads-little-princess", name: "Dad’s Little Princess · Memory Box", price: 2499, priceLabel: "₹2,499", description: "A fuller keepsake set for preserving special occasions, milestones and everyday memories.", details: ["1 × 100-photo A4 album", "1 × 12 × 18 portrait frame", "1 × 3-page photo calendar", "10 Polaroid-style prints"], image: dadsPrincessImages.memoryBox },
  { id: "dads-little-princess-grand", category: "combos", type: "combo", group: "dads-little-princess", name: "Dad’s Little Princess · Always His Girl", price: 3299, priceLabel: "₹3,299", description: "A premium collection celebrating the bond between a father and daughter through a larger album and display pieces.", details: ["1 × 150-photo A3 Premium album", "1 × 12 × 18 statement frame", "1 × 6-page photo calendar", "20 Polaroid-style prints"], image: dadsPrincessImages.grand }
];

module.exports = catalogProducts;
