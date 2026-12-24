// server/data/landmarks.js
//
// The master list of turf zones. This now lives on the server (not in the
// browser) because zone ownership is shared across every player — the
// server is the one source of truth everyone talks to.
//
// To add a new zone: add an object here, then restart the server. It gets
// seeded into the zones table automatically on startup (see db/index.js).
//
// Fields:
//   id          unique slug — also used as the primary key in the database
//   name        shown as the title in the info panel
//   city        which town it's in — the explore feed's city filters are
//               made from these, so a new city gets its own chip for free
//   coords      [latitude, longitude]
//   description shown under the title in the info panel
//   challenges  the pool of photo prompts this zone rotates through — add
//               as many as you want; a zone cycles to the next one on a
//               timer (see CHALLENGE_ROTATION_HOURS in .env)
//
// Optional, for scripts/fetch-photos.js (the card photo before anyone has
// shot a zone):
//   wikipedia   the exact Wikipedia article title, if it isn't the same as
//               `name`
//   photo       a specific Wikimedia Commons file to use instead, e.g.
//               "File:Some photo.jpg" — handy if the automatic pick is bad
//               Set it to false for no photo at all: the card says "No shots
//               yet" until a player shoots the zone
//
// A note on accuracy: coordinates below come from a few different sources —
// Wikipedia infobox coordinates and the National Register of Historic
// Places listings pages (both very precise, since they're meant to pinpoint
// a real building or site), Apple Maps place data, and — for a handful
// marked "approximate" in a comment — geocoded from a real street address
// on the right road, which can be off by a house or two. Nudge any of them
// if you spot one sitting off. To find an exact coordinate yourself,
// right-click the spot on Google Maps and copy the lat/lng it shows you.

const LANDMARKS = [
  {
    id: "goose-creek-high-school",
    name: "Goose Creek High School",
    city: "Goose Creek",
    coords: [32.97412, -80.01635],
    description:
      "Home of the Gators, on Redbank Road. One of the two big public " +
      "high schools anchoring this side of Goose Creek.",
    challenges: [
      "Get the Gators mascot or a school mural in frame.",
      "Frame the school sign with the marquee visible.",
      "Shoot the front entrance from across the parking lot.",
    ],
  },
  {
    id: "stratford-high-school",
    name: "Stratford High School",
    city: "Goose Creek",
    coords: [33.015392, -80.083189], // geocoded from 951 Crowfield Blvd
    description:
      "Home of the Knights, on Crowfield Boulevard — the other half of " +
      "the district's cross-town rivalry.",
    challenges: [
      "Capture the Knights mascot or a school banner.",
      "Frame the main entrance sign.",
      "Get a wide shot of the whole front facade.",
    ],
  },
  {
    id: "st-james-church",
    name: "St. James Church",
    city: "Goose Creek",
    wikipedia: "St. James Church, Goose Creek",
    coords: [32.97549, -80.03267],
    description:
      "A colonial-era Anglican parish church, one of the oldest " +
      "buildings in the area and a genuine historic landmark.",
    challenges: [
      "Frame the steeple against the sky.",
      "Capture the historic churchyard.",
      "Get a close-up of the entrance doors.",
    ],
  },
  {
    id: "goose-creek-city-hall",
    name: "The City of Goose Creek",
    city: "Goose Creek",
    coords: [33.02826, -80.03587], // 519 N Goose Creek Blvd, verified on Google Maps
    description:
      "The Marguerite H. Brown Municipal Center on North Goose Creek " +
      "Boulevard — houses City Hall, the Police Department, and " +
      "Municipal Court.",
    challenges: [
      "Frame the building's main entrance.",
      "Capture the city seal or flag out front.",
      "Get a wide shot showing the whole building.",
    ],
  },

  // --- Goose Creek (8 more) -----------------------------------------------
  {
    id: "otranto-indigo-vats",
    name: "Otranto Plantation Indigo Vats",
    city: "Goose Creek",
    coords: [32.983889, -79.9325], // NRHP-listed, coordinates from the National Register
    description:
      "The weathered brick remains of a colonial-era indigo processing " +
      "site, tucked into the woods off Otranto Road — one of the few " +
      "physical traces left of the indigo trade that once built " +
      "Lowcountry fortunes.",
    challenges: [
      "Frame the old vats up close.",
      "Capture the ruins swallowed by the surrounding woods.",
      "Get a wide shot that shows the site's full layout.",
    ],
  },
  {
    id: "naval-weapons-station-charleston",
    name: "Naval Weapons Station Charleston",
    city: "Goose Creek",
    coords: [32.9655, -79.971306],
    description:
      "The main gate of the Navy's weapons station, straddling the line " +
      "between Goose Creek and North Charleston — a reminder of how " +
      "much of this area's identity runs through the military. Shoot " +
      "from outside the fence line only.",
    challenges: [
      "Frame the entrance sign and flag.",
      "Capture the gate from across the road.",
      "Get a shot that shows the perimeter fencing.",
    ],
  },
  {
    id: "crowfield-golf-club",
    name: "Crowfield Golf & Country Club",
    city: "Goose Creek",
    coords: [33.009107, -80.084814], // approximate — geocoded from a Hamlet Cir address; clubhouse is at 300 Hamlet Cir
    description:
      "A public golf course laid out across the old Crowfield " +
      "Plantation grounds, complete with the plantation's original " +
      "moss-draped avenue of oaks.",
    challenges: [
      "Frame the clubhouse entrance.",
      "Capture the oak allée along the drive.",
      "Get a wide shot of a fairway at sunset.",
    ],
  },
  {
    id: "red-bank-graffiti-park",
    name: "Red Bank Graffiti Park",
    city: "Goose Creek",
    coords: [32.9949, -80.0374], // approximate — across from 101 Red Bank Rd; the park is 104A Red Bank Rd, near US-52
    description:
      "One of the few legal graffiti spots in South Carolina — the " +
      "city opened it in 2021 and the walls get repainted almost " +
      "every week, so no two visits look the same.",
    challenges: [
      "Capture a piece that wasn't there last week.",
      "Shoot an artist mid-spray (ask first!).",
      "Find a close-up detail — drips, layers, old paint peeking through.",
      "Get a wide shot that shows the whole wall at golden hour.",
    ],
  },
  {
    id: "central-creek-park",
    name: "Central Creek Park",
    city: "Goose Creek",
    coords: [33.0152, -80.0449], // approximate — 147 Old Moncks Corner Rd
    description:
      "The city's flagship all-abilities park on Old Moncks Corner " +
      "Road, with Debra's Playground, the Splash Creek pad, a stage " +
      "and lawn, and the Casey Pavilion.",
    challenges: [
      "Find Annie Mae, the park's painted goose statue.",
      "Capture the stage lawn during an event or market day.",
      "Shoot the Casey Pavilion lit up after dark.",
      "Get an action shot on the pickleball or basketball courts.",
    ],
  },
  {
    id: "lake-greenview-park",
    name: "Lake Greenview Park",
    city: "Goose Creek",
    coords: [32.99581, -80.02831], // from the park's Google plus code (XXWC+8M)
    description:
      "A quiet neighborhood lake off Pandora Drive in Greenview " +
      "Acres, ringed by a walking trail with a covered picnic area " +
      "and a dog park.",
    challenges: [
      "Catch a reflection on the lake.",
      "Shoot the trail framed by trees.",
      "Get wildlife — a heron, turtle, or duck — in frame.",
      "Capture sunrise or sunset over the water.",
    ],
  },
  {
    id: "dogwood-park",
    name: "Dogwood Park",
    city: "Goose Creek",
    coords: [32.99927, -80.01471], // from UDisc's location for the park's disc golf course
    description:
      "A wooded park on Liberty Hall Road with an 18-hole disc golf " +
      "course winding through the trees, plus a covered picnic area.",
    challenges: [
      "Freeze a disc in mid-flight.",
      "Frame a disc golf basket in the woods.",
      "Find light breaking through the trees.",
    ],
  },
  {
    id: "carnes-crossroads",
    name: "Carnes Crossroads",
    city: "Goose Creek",
    coords: [33.0553, -80.1029], // SC historical marker at Parish Farms Dr & Van Buren Dr (from HMDB)
    description:
      "Once a rural crossroads on a 1682 royal land grant, now a fast-" +
      "growing community with a working farm, lakes, and a brand-new " +
      "Uptown district. A state historical marker tells its story.",
    challenges: [
      "Frame the Carnes Crossroads historical marker.",
      "Capture old-meets-new — history next to new construction.",
      "Shoot the farm or one of the community lakes.",
    ],
  },

  // --- North Charleston (5) ------------------------------------------------
  {
    id: "riverfront-park",
    name: "Riverfront Park",
    city: "North Charleston",
    coords: [32.8697835, -79.9667466], // 1001 Everglades Dr, verified via mapping data
    description:
      "A waterfront park built on the site of the old Charleston Naval " +
      "Base, with sweeping views across the Cooper River — one of " +
      "North Charleston's most-visited green spaces.",
    challenges: [
      "Frame the river view from the pier.",
      "Capture the park's walking paths.",
      "Get a sunset shot over the water.",
    ],
  },
  {
    id: "north-charleston-coliseum-pac",
    name: "North Charleston Coliseum & Performing Arts Center",
    city: "North Charleston",
    coords: [32.8655037, -80.022409], // 5001 Coliseum Dr, verified via mapping data
    description:
      "The city's biggest arena and theater complex, on Coliseum Drive " +
      "— home to concerts, hockey, and conventions alike.",
    challenges: [
      "Frame the main entrance and marquee.",
      "Capture the building's exterior architecture.",
      "Get a wide shot from the parking lot.",
    ],
  },
  {
    id: "park-circle",
    name: "Park Circle",
    city: "North Charleston",
    photo: false, // the closest Wikimedia photo is of something else
    coords: [32.8812859, -79.9850877], // verified via topographic map data
    description:
      "The literal traffic circle at the heart of North Charleston's " +
      "Park Circle neighborhood, now surrounded by the breweries and " +
      "shops that gave the area its comeback.",
    challenges: [
      "Frame the circle itself from street level.",
      "Capture the neighborhood storefronts around it.",
      "Get a shot that shows the park at its center.",
    ],
  },
  {
    id: "chicora-graded-school",
    name: "Chicora Graded School",
    city: "North Charleston",
    photo: false, // the closest Wikimedia photo is of something else
    coords: [32.85583, -79.96889], // NRHP-listed, 1912 Success St
    description:
      "A historic schoolhouse on Success Street, listed on the " +
      "National Register — one of the oldest surviving school " +
      "buildings in North Charleston.",
    challenges: [
      "Frame the school's front facade.",
      "Capture a close-up of the building's period details.",
      "Get a wide shot showing the whole structure.",
    ],
  },
  {
    id: "charleston-navy-yard-historic-district",
    name: "Charleston Navy Yard Historic District",
    city: "North Charleston",
    coords: [32.86194, -79.96278], // NRHP-listed
    description:
      "The historic core of the old Charleston Naval Base — the same " +
      "shipyard where the Confederate submarine H.L. Hunley is " +
      "conserved today.",
    challenges: [
      "Frame one of the district's historic brick buildings.",
      "Capture the old shipyard's industrial character.",
      "Get a wide shot of the waterfront here.",
    ],
  },

  // --- Summerville (6) ------------------------------------------------------
  {
    id: "colonial-dorchester-shs",
    name: "Colonial Dorchester State Historic Site",
    city: "Summerville",
    coords: [32.95028, -80.17028], // NRHP-listed ("Old Dorchester"), 300 State Park Rd
    description:
      "The ruins of Fort Dorchester and a colonial bell tower mark the " +
      "site of one of South Carolina's earliest inland settlements, on " +
      "the banks of the Ashley River.",
    challenges: [
      "Frame the tabby fort ruins.",
      "Capture the bell tower against the sky.",
      "Get a wide shot of the riverside setting.",
    ],
  },
  {
    id: "old-white-meeting-house",
    name: "Old White Meeting House Ruins and Cemetery",
    city: "Summerville",
    coords: [32.96556, -80.19472], // NRHP-listed
    description:
      "The brick ruins of a colonial-era church, destroyed in the 1886 " +
      "Charleston earthquake, standing watch over a centuries-old " +
      "cemetery.",
    challenges: [
      "Frame the ruined walls against the trees.",
      "Capture the old headstones in the cemetery.",
      "Get a close-up of the brickwork detail.",
    ],
  },
  {
    id: "summerville-historic-district",
    name: "Downtown Summerville Historic District",
    city: "Summerville",
    wikipedia: "Summerville Historic District",
    coords: [33.01472, -80.18306], // NRHP-listed
    description:
      "The tree-lined heart of old Summerville, built around " +
      "Hutchinson Square and Main Street — the town's original " +
      "'pine belt' resort district.",
    challenges: [
      "Frame Main Street from the sidewalk.",
      "Capture one of the historic homes or storefronts.",
      "Get a shot under the live oaks.",
    ],
  },
  {
    id: "middleton-place",
    name: "Middleton Place",
    city: "Summerville",
    coords: [32.90528, -80.1375], // NRHP-listed
    description:
      "One of America's oldest landscaped gardens, laid out on a bend " +
      "of the Ashley River — still blooming on the grounds of a former " +
      "rice plantation.",
    challenges: [
      "Frame the terraced gardens.",
      "Capture the reflection in the Butterfly Lakes.",
      "Get a wide shot of the river from the bluff.",
    ],
  },
  {
    id: "azalea-park",
    name: "Azalea Park",
    city: "Summerville",
    coords: [33.014508, -80.179958], // 105 W 5th South St, cross-checked against two sources
    description:
      "Home of the Flowertown Festival every spring, when the whole " +
      "park turns pink and white with blooming azaleas.",
    challenges: [
      "Frame the park's sculpture garden.",
      "Capture the azaleas in bloom (or the bare bushes off-season).",
      "Get a wide shot of the walking paths.",
    ],
  },
  {
    id: "ashley-river-road",
    name: "Ashley River Road",
    city: "Summerville",
    coords: [32.88972, -80.12083], // NRHP-listed
    description:
      "A National Historic Landmark corridor lined with centuries-old " +
      "live oaks, connecting Summerville to Charleston's grand " +
      "plantation row.",
    challenges: [
      "Frame the oak canopy over the road.",
      "Capture the Spanish moss up close.",
      "Get a shot looking straight down the road.",
    ],
  },

  // --- Daniel Island (4) -----------------------------------------------------
  {
    id: "credit-one-stadium",
    name: "Credit One Stadium",
    city: "Daniel Island",
    coords: [32.86254, -79.90392], // approximate — geocoded from a neighboring Seven Farms Dr address
    description:
      "The largest stadium built specifically for women's tennis in " +
      "the world, home to the Charleston Open every spring.",
    challenges: [
      "Frame the main entrance plaza.",
      "Capture the stadium bowl from the stands.",
      "Get a wide shot of the grounds.",
    ],
  },
  {
    id: "musc-health-stadium",
    name: "MUSC Health Stadium",
    city: "Daniel Island",
    coords: [32.8702487, -79.919538], // 1990 Daniel Island Dr, verified via Wikipedia
    description:
      "Home pitch of the Charleston Battery, one of the oldest " +
      "professional soccer clubs in the country.",
    challenges: [
      "Frame the pitch from the stands.",
      "Capture the entrance gates.",
      "Get a wide shot of the stadium exterior.",
    ],
  },
  {
    id: "etiwan-park",
    name: "Etiwan Park",
    city: "Daniel Island",
    coords: [32.856, -79.9253], // 453 Seven Farms Dr, verified via Wikipedia
    description:
      "A small waterfront park on Seven Farms Drive with sweeping " +
      "marsh views out toward the Wando River.",
    challenges: [
      "Frame the marsh view at low tide.",
      "Capture the park's walking path.",
      "Get a sunset shot over the water.",
    ],
  },
  {
    id: "pierce-park",
    name: "Pierce Park",
    city: "Daniel Island",
    photo: false, // the closest Wikimedia photo is of something else
    coords: [32.8468855, -79.9048625], // approximate — geocoded from a nearby Pierce St address
    description:
      "A neighborhood park and pool overlooking the Wando River, " +
      "tucked into one of Daniel Island's oldest residential sections.",
    challenges: [
      "Frame the pavilion.",
      "Capture the river view from the park.",
      "Get a wide shot of the walking trails.",
    ],
  },

  // --- Downtown Charleston (15, added Dec 2026; coordinates from OpenStreetMap unless noted) ---
  {
    id: "white-point-garden",
    name: "White Point Garden",
    city: "Charleston",
    photo: "File:White Point Gardens - panoramio.jpg",
    coords: [32.76981, -79.93035],
    description:
      "The oak-shaded park at the very tip of the peninsula, better " +
      "known as the Battery, lined with old cannons and looking out " +
      "over Charleston Harbor.",
    challenges: [
      "Frame the harbor through the live oaks.",
      "Get one of the old cannons in the foreground.",
      "Shoot the bandstand with the oaks around it.",
    ],
  },
  {
    id: "rainbow-row",
    name: "Rainbow Row",
    city: "Charleston",
    photo: "File:Rainbow Row Charleston July 2024 2.jpg",
    coords: [32.7757, -79.9272], // approximate: middle of 79-107 East Bay St
    description:
      "The famous run of pastel Georgian row houses on East Bay Street." +
      " People live here, so shoot from the public sidewalk.",
    challenges: [
      "Fit at least four house colors in one frame.",
      "Find a detail: a door, a shutter, a window box.",
      "Shoot the row in early morning or evening light.",
    ],
  },
  {
    id: "charleston-waterfront-park",
    name: "Joe Riley Waterfront Park",
    city: "Charleston",
    photo: "File:Charleston-SC-pineapple-fountain.jpg",
    coords: [32.7774, -79.92522],
    description:
      "Harborfront park on Concord Street with a long palmetto-lined " +
      "walk, a pier, and the Pineapple Fountain.",
    challenges: [
      "Frame the Pineapple Fountain.",
      "Capture the harbor from the pier.",
      "Use the rows of trees as leading lines.",
    ],
  },
  {
    id: "charleston-city-market",
    name: "Charleston City Market",
    city: "Charleston",
    photo: "File:Market-hall-charleston-sc1.jpg",
    coords: [32.7803, -79.9314], // Market Hall, from the National Register
    description:
      "The historic Market Hall on Meeting Street and the long brick " +
      "sheds behind it, where sweetgrass basket makers and other " +
      "vendors sell their work.",
    challenges: [
      "Shoot Market Hall from across Meeting Street.",
      "Capture the long view down one of the sheds.",
      "Close-up of a sweetgrass basket (ask the maker first).",
    ],
  },
  {
    id: "four-corners-of-law",
    name: "Four Corners of Law",
    city: "Charleston",
    photo: "File:US Post Office and Courthouse, French Quarter, Charleston, SC (49452428742).jpg",
    coords: [32.7761, -79.9308], // St. Michael's Church, from the National Register
    description:
      "Broad and Meeting, where St. Michael's Church, City Hall, the " +
      "county courthouse and the federal courthouse and post office " +
      "each hold a corner.",
    challenges: [
      "Get two of the four corners in one frame.",
      "Shoot St. Michael's steeple against the sky.",
      "Capture the intersection after dark.",
    ],
  },
  {
    id: "colonial-lake",
    name: "Colonial Lake",
    city: "Charleston",
    photo: "File:Charleston - Colonial Lake & Rutledge Street.jpg",
    coords: [32.77656, -79.94099],
    description:
      "A walled tidal lake in Harleston Village with a wide walking " +
      "path all the way around it.",
    challenges: [
      "Catch the houses reflected in the water.",
      "Shoot a wide view across the whole lake.",
      "Capture golden hour from the walking path.",
    ],
  },
  {
    id: "college-of-charleston",
    name: "College of Charleston",
    city: "Charleston",
    photo: "File:Randolph Hall.jpg",
    coords: [32.7844, -79.9375], // from the National Register
    description:
      "The historic heart of campus: Randolph Hall and the Cistern " +
      "Yard, under huge moss-draped oaks.",
    challenges: [
      "Frame Randolph Hall through the oaks.",
      "Capture the Spanish moss up close.",
      "Find a brick path or gate that leads the eye in.",
    ],
  },
  {
    id: "marion-square",
    name: "Marion Square",
    city: "Charleston",
    photo: "File:SC State Arsenal Marion Square Aug2010 01.jpg",
    coords: [32.78683, -79.93567],
    description:
      "Downtown's big open green between King and Meeting, with the " +
      "castle-like old Citadel building along one side.",
    challenges: [
      "Shoot the old Citadel building across the lawn.",
      "Capture the square on a market day.",
      "Find a church steeple rising over the park.",
    ],
  },
  {
    id: "aiken-rhett-house",
    name: "Aiken-Rhett House",
    city: "Charleston",
    photo: "File:Aiken-Rhett House, 2022.jpg",
    coords: [32.7914, -79.935], // from the National Register
    description:
      "A preserved-as-found 1820s house museum on Elizabeth Street. Its" +
      " surviving quarters tell the story of the enslaved people who " +
      "lived and worked here.",
    challenges: [
      "Capture the house from the street.",
      "Find a texture: peeling paint, worn brick, old iron.",
      "Frame the house through its fence or trees.",
    ],
  },
  {
    id: "south-carolina-aquarium",
    name: "South Carolina Aquarium",
    city: "Charleston",
    photo: "File:360 Concord.JPG",
    coords: [32.79107, -79.92548],
    description:
      "The aquarium on the Cooper River waterfront, with harbor views " +
      "from the plaza outside.",
    challenges: [
      "Shoot the building from the waterfront.",
      "Capture a boat passing on the Cooper River.",
      "Get the Ravenel Bridge in the background.",
    ],
  },
  {
    id: "cannon-park",
    name: "Cannon Park",
    city: "Charleston",
    photo: "File:Cannon Park.JPG",
    coords: [32.78287, -79.94416],
    description:
      "A quiet park where four tall columns are all that's left of the " +
      "old Charleston Museum building.",
    challenges: [
      "Frame all four columns.",
      "Shoot straight up from the base of a column.",
      "Use a column's shadow in the shot.",
    ],
  },
  {
    id: "brittlebank-park",
    name: "Brittlebank Park",
    city: "Charleston",
    photo: "File:Brittlebank Park.jpg",
    coords: [32.78802, -79.96057],
    description:
      "A riverside park on Lockwood Drive with a pier and wide-open " +
      "sunsets over the Ashley River marsh.",
    challenges: [
      "Capture sunset over the Ashley.",
      "Shoot the marsh grass at low tide.",
      "Use the pier as a leading line.",
    ],
  },
  {
    id: "riley-park",
    name: "Joseph P. Riley Jr. Park",
    city: "Charleston",
    photo: "File:RileyPark2018.jpg",
    coords: [32.79066, -79.96093],
    description:
      "\"The Joe\": home of the Charleston RiverDogs, right beside the " +
      "Ashley River.",
    challenges: [
      "Shoot the main entrance.",
      "Capture the ballpark lights on a game night.",
      "Tell a baseball story without showing the field.",
    ],
  },
  {
    id: "the-citadel",
    name: "The Citadel",
    city: "Charleston",
    photo: "File:Thomas Padgett Barracks.jpg",
    coords: [32.7964, -79.96118],
    description:
      "The military college's white, castle-like campus around " +
      "Summerall Field. Check for visitor rules before you walk on.",
    challenges: [
      "Frame Padgett-Thomas Barracks and its tower.",
      "Capture a wide view across Summerall Field.",
      "Find a repeating pattern in the arches.",
    ],
  },
  {
    id: "hampton-park",
    name: "Hampton Park",
    city: "Charleston",
    photo: "File:Concession stand at Hampton Park.jpg",
    coords: [32.79949, -79.95641],
    description:
      "A big garden park beside The Citadel, with flower beds, old oaks" +
      " and a pond.",
    challenges: [
      "Fill the frame with flowers.",
      "Capture a reflection in the pond.",
      "Shoot the gazebo framed by trees.",
    ],
  },

  // --- Summerville (15, added Dec 2026; coordinates from OpenStreetMap unless noted) ---
  {
    id: "hutchinson-square",
    name: "Hutchinson Square",
    city: "Summerville",
    photo: "File:Townhall of Summerville, South Carolina, U.S.A.jpg",
    coords: [33.01961, -80.17556],
    description:
      "Summerville's town square on Main Street, next to Town Hall and " +
      "a short walk from the World's Largest Sweet Tea.",
    challenges: [
      "Shoot Town Hall from the square.",
      "Get the giant sweet tea jar in frame.",
      "Capture the square lit up after dark.",
    ],
  },
  {
    id: "doty-park",
    name: "Doty Park",
    city: "Summerville",
    coords: [33.02734, -80.17696],
    description:
      "A recently renovated town park on North Laurel Street with " +
      "tennis courts and the Depot building.",
    challenges: [
      "Frame the Depot building.",
      "Use the court lines to make a graphic shot.",
      "Shoot the park's trees in low evening light.",
    ],
  },
  {
    id: "gahagan-park",
    name: "Gahagan Park",
    city: "Summerville",
    coords: [33.00985, -80.16613],
    description:
      "The town's big sports park on West Boundary Street, with ball " +
      "fields and a wooden castle-style playground.",
    challenges: [
      "Capture the ball field lights at dusk.",
      "Shoot the wooden towers from a low angle.",
      "Get a wide shot of an empty field.",
    ],
  },
  {
    id: "summerville-memorial-stadium",
    name: "Memorial Stadium",
    city: "Summerville",
    coords: [33.01016, -80.18107],
    description:
      "John McKissick Field, home of Summerville Green Wave football and " +
      "named for the town's legendary coach. Shoot from outside unless " +
      "it's a game night.",
    challenges: [
      "Capture the stadium lights on a Friday night.",
      "Frame the stadium sign or entrance.",
      "Find a detail that says football town.",
    ],
  },
  {
    id: "sawmill-branch-trail",
    name: "Sawmill Branch Trail",
    city: "Summerville",
    coords: [32.99901, -80.18847],
    description:
      "A paved walking and biking trail that follows Sawmill Branch " +
      "through the middle of Summerville.",
    challenges: [
      "Use the trail as a leading line.",
      "Capture light coming through the trees.",
      "Find wildlife along the water.",
    ],
  },
  {
    id: "huger-park",
    name: "Huger Park",
    city: "Summerville",
    coords: [33.0236, -80.18478], // 615 W Richardson Ave
    description:
      "A small neighborhood park on West Richardson Avenue, in one of " +
      "the prettiest old parts of town.",
    challenges: [
      "Shoot the pines from the ground up.",
      "Frame the picnic shelter through the trees.",
      "Capture West Richardson Avenue's tree cover.",
    ],
  },
  {
    id: "pine-trace-park",
    name: "Pine Trace Park",
    city: "Summerville",
    coords: [32.98163, -80.1593], // park office, 303 Chandler Creek Rd
    description:
      "Dorchester County's 300-acre nature park, opened in 2025, with " +
      "trails, fishing and disc golf. Small entry fee.",
    challenges: [
      "Freeze a disc in mid-flight.",
      "Capture the pines in early light.",
      "Shoot a reflection on the water.",
    ],
  },
  {
    id: "ashley-river-park",
    name: "Ashley River Park",
    city: "Summerville",
    coords: [32.95773, -80.19659],
    description:
      "A county park off Bacons Bridge Road with a riverside trail, " +
      "fishing pond and kayak launch. Small entry fee.",
    challenges: [
      "Capture the Ashley River through the trees.",
      "Shoot a reflection on the fishing pond.",
      "Frame a kayak on the water.",
    ],
  },
  {
    id: "ashley-river-preserve",
    name: "Ashley River Preserve & Jessen Landing",
    city: "Summerville",
    coords: [32.9476, -80.16485], // the boat ramp
    description:
      "A brand-new preserve that opened in November 2026, beside the " +
      "public boat landing at the end of Ladson Road.",
    challenges: [
      "Shoot the river from the boardwalk or pier.",
      "Capture a boat heading out.",
      "Get the marsh at sunrise or sunset.",
    ],
  },
  {
    id: "brown-family-park",
    name: "Brown Family Park",
    city: "Summerville",
    coords: [33.04274, -80.14418],
    description:
      "A Nexton-area park built around the Grayson Rosenberg Memorial " +
      "Amphitheater.",
    challenges: [
      "Frame the amphitheater stage.",
      "Capture a crowd on an event night.",
      "Find strong lines in the amphitheater's shape.",
    ],
  },
  {
    id: "brighton-park",
    name: "Brighton Park",
    city: "Summerville",
    coords: [33.05848, -80.14856],
    description:
      "The village green in Nexton's Brighton Park neighborhood, ringed" +
      " by front porches.",
    challenges: [
      "Shoot across the green at golden hour.",
      "Capture a front-porch street scene.",
      "Find a detail that says new Summerville.",
    ],
  },
  {
    id: "nexton-square",
    name: "Nexton Square",
    city: "Summerville",
    coords: [33.04116, -80.14126],
    description:
      "An open-air shopping and dining square with a central plaza.",
    challenges: [
      "Capture the plaza lights after dark.",
      "Find a reflection in a storefront window.",
      "Shoot the square from a low angle.",
    ],
  },
  {
    id: "summers-corner",
    name: "Summers Corner",
    city: "Summerville",
    coords: [32.95233, -80.26486],
    description:
      "A growing garden-style community southwest of town, centered " +
      "here on its performing arts center.",
    challenges: [
      "Frame the performing arts center.",
      "Capture one of the community's gardens.",
      "Shoot new streets against old forest.",
    ],
  },
  {
    id: "exchange-park",
    name: "Exchange Park Fairgrounds",
    city: "Summerville",
    photo: "File:SC Coastal Fair aerial - panoramio.jpg",
    coords: [32.99736, -80.10692],
    description:
      "The Ladson fairgrounds, home of the Coastal Carolina Fair every " +
      "fall.",
    challenges: [
      "Capture the fair rides lit up at night.",
      "Shoot the empty grounds in the off-season.",
      "Find a splash of color.",
    ],
  },
  {
    id: "legend-oaks-golf-club",
    name: "Legend Oaks Golf Club",
    city: "Summerville",
    coords: [32.94755, -80.24223],
    description:
      "A golf course southwest of town, set among old live oaks. Stay " +
      "off the course unless you're playing.",
    challenges: [
      "Frame one of the old live oaks.",
      "Capture the clubhouse at golden hour.",
      "Get a fairway view from the public side.",
    ],
  },

  // --- Goose Creek area (10, added Dec 2026; coordinates from OpenStreetMap unless noted) ---
  {
    id: "etling-park",
    name: "Etling Park",
    city: "Goose Creek",
    coords: [32.9947, -80.043],
    description:
      "A small city park at Ellen Drive and Iris Street, tucked into a " +
      "neighborhood near the graffiti park.",
    challenges: [
      "Turn the playground into pure shape and color.",
      "Capture long evening shadows.",
      "Shoot the park from ground level.",
    ],
  },
  {
    id: "fairfax-park",
    name: "Fairfax Park",
    city: "Goose Creek",
    coords: [33.03006, -80.05902],
    description:
      "A city park with picnic space at St. James Avenue and Fairfax " +
      "Boulevard.",
    challenges: [
      "Frame the picnic area through the trees.",
      "Capture traffic light trails on St. James Avenue.",
      "Find a detail most people walk past.",
    ],
  },
  {
    id: "forest-lawn-park",
    name: "Forest Lawn Park",
    city: "Goose Creek",
    coords: [32.98272, -80.02585],
    description:
      "A neighborhood park at 181 Giles Drive, between St. James Church" +
      " and Lake Greenview.",
    challenges: [
      "Shoot the tree canopy from below.",
      "Capture the park in early morning light.",
      "Find symmetry somewhere in the park.",
    ],
  },
  {
    id: "felkel-field",
    name: "Felkel Field Sports Complex",
    city: "Goose Creek",
    coords: [33.0128, -80.02764],
    description:
      "Goose Creek's baseball and softball complex on Lucy Drive. The " +
      "fields are for teams only, so shoot from outside the fence.",
    challenges: [
      "Shoot a field through the chain-link fence.",
      "Capture the ball field lights at dusk.",
      "Tell a baseball story with one object.",
    ],
  },
  {
    id: "foster-creek-park",
    name: "Foster Creek Park",
    city: "Goose Creek",
    coords: [32.97075, -80.03053],
    description:
      "A city park on Foster Creek Road with soccer fields, a " +
      "playground and picnic tables.",
    challenges: [
      "Frame a soccer goal at sunset.",
      "Use the field lines as leading lines.",
      "Capture the park right after rain.",
    ],
  },
  {
    id: "goose-creek-library",
    name: "Goose Creek Library",
    city: "Goose Creek",
    coords: [33.02021, -80.04349],
    description:
      "The Berkeley County Library's Goose Creek branch, on Old Moncks " +
      "Corner Road.",
    challenges: [
      "Frame the front entrance.",
      "Shoot a book with the library behind it.",
      "Capture the building at blue hour.",
    ],
  },
  {
    id: "wannamaker-county-park",
    name: "Wannamaker County Park",
    city: "Goose Creek",
    coords: [32.97842, -80.0533],
    description:
      "A huge county park on the Goose Creek and North Charleston line," +
      " with wooded trails and wetlands. Small entry fee.",
    challenges: [
      "Capture a trail disappearing into the woods.",
      "Find a reflection in the wetlands.",
      "Get wildlife in frame, from a safe distance.",
    ],
  },
  {
    id: "charleston-southern-university",
    name: "Charleston Southern University",
    city: "Goose Creek",
    photo: "File:Charleston Southern.jpg",
    coords: [32.98264, -80.0711],
    description:
      "The Buccaneers' campus just outside Goose Creek, known for its " +
      "reflection pond and chapel spire.",
    challenges: [
      "Catch the chapel reflected in the pond.",
      "Frame the spire through the trees.",
      "Capture Buccaneer pride somewhere on campus.",
    ],
  },
  {
    id: "cypress-gardens",
    name: "Cypress Gardens",
    city: "Goose Creek",
    photo: "File:Moncks Corner - Cypress Gardens 06.jpg",
    coords: [33.04767, -79.94897],
    description:
      "A blackwater cypress swamp with boat rides and garden trails, " +
      "northeast of town. Entry fee, and last entry is at 4 PM.",
    challenges: [
      "Capture cypress trees mirrored in black water.",
      "Shoot from inside a boat.",
      "Find wildlife, and keep your distance from gators.",
    ],
  },
  {
    id: "hanahan-amphitheater",
    name: "Hanahan Amphitheater",
    city: "Hanahan",
    photo: false, // the closest Wikimedia photo is of something else
    coords: [32.93319, -80.02519],
    description:
      "A lakeside stage and park in Hanahan with a walking trail and a " +
      "wide view of the Goose Creek Reservoir.",
    challenges: [
      "Shoot the reservoir at sunset.",
      "Frame the stage from the top of the lawn.",
      "Capture the walking trail along the water.",
    ],
  },
  {
    id: "otranto-plantation-marker",
    name: "Otranto Plantation Marker",
    city: "Hanahan",
    photo: false, // the closest Wikimedia photo is of something else
    coords: [32.965, -80.0419], // on Otranto Blvd, from HMDB
    description:
      "The historical marker for Otranto Plantation, once home to Alexander " +
      "Garden, the botanist the gardenia is named after. The homes nearby " +
      "are private, so shoot from the street.",
    challenges: [
      "Frame the marker with the trees behind it.",
      "Find a flower or leaf that Alexander Garden would have stopped for.",
      "Capture the light coming through the trees on Otranto Boulevard.",
    ],
  },
  {
    id: "otranto-road-library",
    name: "Otranto Road Library",
    city: "North Charleston",
    photo: false, // the closest Wikimedia photo is of something else
    coords: [32.96386, -80.04781], // 2261 Otranto Rd
    description:
      "The Charleston County Public Library branch on Otranto Road.",
    challenges: [
      "Frame the front entrance.",
      "Shoot a book with the library behind it.",
      "Find strong lines or shadows on the building.",
    ],
  },
  {
    id: "otranto-plaza",
    name: "Otranto Plaza",
    city: "North Charleston",
    photo: false, // the closest Wikimedia photo is of something else
    coords: [32.96804, -80.04338], // 8780 Rivers Ave
    description:
      "A busy neighborhood shopping center on Rivers Avenue, full of small " +
      "local businesses.",
    challenges: [
      "Capture the storefront signs lit up after dark.",
      "Show the rush of Rivers Avenue with motion blur.",
      "Find the most colorful corner of the plaza.",
    ],
  },
  {
    id: "hanahan-neighborhood-park",
    name: "Neighborhood Park",
    city: "Hanahan",
    coords: [32.96039, -80.03183], // from Google Maps
    description:
      "A small, quiet park on the Goose Creek Reservoir with a gazebo, porch " +
      "swings and a playground.",
    challenges: [
      "Shoot the reservoir with the gazebo in frame.",
      "Capture a reflection on the water.",
      "Make an empty swing tell a story.",
    ],
  },
  {
    id: "roma-road-park",
    name: "Roma Road Park",
    city: "Hanahan",
    coords: [32.95218, -80.03511], // from Google Maps
    description:
      "A neighborhood park in Hanahan with a playground and a covered " +
      "pavilion, with water close by.",
    challenges: [
      "Use the pavilion to frame your shot.",
      "Shoot the playground from a low angle.",
      "Capture the water near the park.",
    ],
  },
  {
    id: "northwoods-park",
    name: "Northwoods Park",
    city: "North Charleston",
    photo: false, // the closest Wikimedia photo is of something else
    coords: [32.95688, -80.05909], // 8348 Greenridge Rd
    description:
      "A city park on Greenridge Road with a fishing pond, ball fields, a " +
      "butterfly garden and a community center.",
    challenges: [
      "Capture a reflection in the pond.",
      "Get a close-up in the butterfly garden.",
      "Shoot the ball fields at golden hour.",
    ],
  },
  {
    id: "northwood-baptist-church",
    name: "Northwood Baptist Church",
    city: "North Charleston",
    coords: [32.95414, -80.0478], // 2200 Greenridge Rd
    description:
      "A large church on Greenridge Road. Be respectful, especially during " +
      "services.",
    challenges: [
      "Frame the church against the sky.",
      "Find symmetry in the architecture.",
      "Shoot the building in early morning light.",
    ],
  },
  {
    id: "promenade-at-northwoods",
    name: "The Promenade at Northwoods",
    city: "North Charleston",
    coords: [32.94796, -80.03873], // 7800 Rivers Ave
    description:
      "An open-air shopping center on Rivers Avenue, across from Northwoods " +
      "Mall.",
    challenges: [
      "Turn a row of storefronts into leading lines.",
      "Capture the parking lot lights at blue hour.",
      "Find a reflection in a shop window.",
    ],
  },
  {
    id: "northwoods-mall",
    name: "Northwoods Mall",
    city: "North Charleston",
    coords: [32.94461, -80.04432], // 2150 Northwoods Blvd
    description:
      "North Charleston's big indoor mall, just off Rivers Avenue.",
    challenges: [
      "Frame one of the main entrances from outside.",
      "Show the scale of the mall with a person in the shot.",
      "Capture the mall lights after sunset.",
    ],
  },
  {
    id: "carolina-ice-palace",
    name: "Carolina Ice Palace",
    city: "North Charleston",
    coords: [32.94016, -80.04851], // 7665 Northwoods Blvd
    description:
      "Two indoor ice rinks on Northwoods Boulevard, home to skating and " +
      "hockey in the Lowcountry.",
    challenges: [
      "Capture the building's sign.",
      "Show something icy in the Lowcountry heat.",
      "Get skates or hockey gear in frame.",
    ],
  },
];

module.exports = LANDMARKS;
