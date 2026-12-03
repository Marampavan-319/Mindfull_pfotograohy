/**
 * Clearly labelled demonstration showcase data for initial gallery & review display.
 * Replace or delete via the Admin dashboard once genuine customer submissions are approved.
 */

const demoMemories = [
  {
    customerName: "Sample Story · Meera & Family",
    title: "Sunday afternoon with our Family Memory Box",
    description: "We gathered everyone in the living room to unbox our printed family album and matching Polaroids. Turning physical pages together brought back years of shared smiles.",
    productSlug: "family-memories",
    productName: "Family Memory Box",
    category: "Family",
    imagePath: "assets/images/demo/memory-family.jpg"
  },
  {
    customerName: "Sample Story · Aarav & Diya",
    title: "Framing our wedding day portrait",
    description: "Our favourite wedding photograph now sits right on our living room shelf. The print warmth and wooden frame finish feel timeless.",
    productSlug: "timeless-2",
    productName: "Timeless Memories · Heirloom",
    category: "Wedding",
    imagePath: "assets/images/demo/memory-wedding.jpg"
  },
  {
    customerName: "Sample Story · Final Year Batch",
    title: "Convocation day Polaroids on campus",
    description: "Every friend in our graduating squad took home instant Polaroid prints from the ceremony. Looking at these keepsakes still brings back campus laughter.",
    productSlug: "department-2",
    productName: "Department Chronicles · Farewell Edition",
    category: "College",
    imagePath: "assets/images/demo/memory-college.jpg"
  },
  {
    customerName: "Sample Story · Rhea & Friends",
    title: "A surprise birthday keepsake frame",
    description: "We surprised our best friend with a framed portrait and Polaroid set from our road trips. It turned out to be the most heartfelt gift of the evening.",
    productSlug: "friends-forever-1",
    productName: "Friends Forever · Bestie Set",
    category: "Birthday",
    imagePath: "assets/images/demo/memory-birthday.jpg"
  },
  {
    customerName: "Sample Story · Picnic Crew",
    title: "Golden hour prints in the meadow",
    description: "Brought our favourite travel photos printed as keepsakes to our weekend catch-up. Nothing beats holding real photographs with your closest friends.",
    productSlug: "my-gang-2",
    productName: "My Gang · Squad Celebration",
    category: "Friends",
    imagePath: "assets/images/memories/friends-forever.jpg"
  },
  {
    customerName: "Sample Story · Vikram & Ananya",
    title: "Dad’s Little Princess park portrait",
    description: "Turned our favourite outdoor father-and-daughter candid shot into a large 12 × 18 keepsake frame for Father’s Day.",
    productSlug: "dads-little-princess-frame",
    productName: "Dad’s Little Princess · Forever Frame",
    category: "Special Occasions",
    imagePath: "assets/images/memories/dads-little-princess.jpg"
  }
];

const demoReviews = [
  {
    customerName: "Meera Nair (Demo Showcase)",
    avatarUrl: "assets/images/demo/avatar-1.jpg",
    productSlug: "family-memories",
    productName: "Family Memory Box",
    rating: 5,
    reviewText: "Sample showcase review: The hardcover A4 album pages feel thick and archival, and the colour reproduction on our family portraits is wonderfully warm.",
    photoPath: "assets/images/demo/memory-family.jpg"
  },
  {
    customerName: "Diya Sharma (Demo Showcase)",
    avatarUrl: "assets/images/demo/avatar-2.jpg",
    productSlug: "timeless-2",
    productName: "Timeless Memories · Heirloom",
    rating: 5,
    reviewText: "Sample showcase review: Ordered this heirloom set for our anniversary. The wooden frame and A3 album arrived carefully packed and ready to gift.",
    photoPath: "assets/images/demo/memory-wedding.jpg"
  },
  {
    customerName: "Rohan Verma (Demo Showcase)",
    avatarUrl: "assets/images/demo/avatar-3.jpg",
    productSlug: "department-2",
    productName: "Department Chronicles · Farewell Edition",
    rating: 5,
    reviewText: "Sample showcase review: Great keepsake bundle for our graduating batch. The Polaroid prints and batch album made farewell day unforgettable.",
    photoPath: "assets/images/demo/memory-college.jpg"
  },
  {
    customerName: "Kavya Menon (Demo Showcase)",
    avatarUrl: "assets/images/demo/avatar-4.jpg",
    productSlug: "friends-forever-1",
    productName: "Friends Forever · Bestie Set",
    rating: 4,
    reviewText: "Sample showcase review: Lovely birthday gift combination—the tabletop frame and calendar were crisp and made our friend smile right away.",
    photoPath: "assets/images/demo/memory-birthday.jpg"
  }
];

module.exports = { demoMemories, demoReviews };
