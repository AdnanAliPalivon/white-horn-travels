/* ============================================================
   White Horn Travels: all site text lives here.
   Packages (with market-researched prices) come from js/packages.js.
   "media" lists photo sets: folders in assets/stock/ (see js/media.js).
   ============================================================ */
window.SITE = {
  contactEmail: 'whitehorntravels@gmail.com',
  whatsapp: '923195881466',

  defaults: {
    incl: ['Private car or 4x4 jeep with an experienced mountain driver', 'English-speaking local guide', 'Hotels or guesthouses, twin share', 'Entry tickets and park fees on the route', 'Airport pickup and drop-off in Gilgit or Skardu'],
    excl: ['International flights and Pakistan visa', 'Travel insurance (with helicopter rescue for treks)', 'Tips, drinks, laundry and shopping', 'Extra nights caused by flight cancellations or landslides'],
  },

  packages: window.PACKAGES || [],

  /* ---------------- VIDEOS: which stock clip plays behind which card (file names in assets/stock-video/) ----------------
     Several names separated by | : the first one that exists is used. No match = photo slideshow only. */
  heroVideo: 'hero-karakoram-gilgit-baltistan|hero-karakoram-hunza|hunza-autumn-kkh-aerial',
  vids: {
    'hero-card': 'generic-yaks',
    'svc:trek': 'gilgit-baltistan-peaks', 'svc:sightseeing': 'hunza-altit-aerial', 'svc:culture': 'lahore-badshahi-drone',
    'svc:climb': 'generic-mountaineers-snowy-ridge', 'svc:yak': 'generic-yaks', 'svc:wildlife': 'generic-ibex-snow-slope',
    'svc:research': 'northern-pakistan-binoculars-explorer', 'svc:extra': 'attabad-drone',
    // treks
    'k2-base-camp-trek': 'gilgit-baltistan-peaks', 'shimshal-pass-trek': 'generic-mountains-river-aerial', 'thalle-la-trek': 'skardu-autumn-town-aerial',
    'rakaposhi-base-camp-trek': 'rakaposhi-drone', 'nanga-parbat-base-camp-trek': 'nanga-parbat-fairy-meadows',
    // sightseeing
    'hunza-khunjerab-sightseeing': 'attabad-gorge', 'skardu-shangrila-deosai': 'skardu-katpana-cold-desert-aerial', 'grand-northern-pakistan': 'hunza-autumn-village-aerial',
    'place:Deosai National Park': 'deosai-sheosar-lake', 'place:Rakaposhi viewpoints': 'rakaposhi-hunza-camp-view',
    // culture
    'gandhara-buddhist-heritage': 'mankiala-stupa-aerial', 'wakhi-culture-upper-hunza': 'pakistan-terraced-fields-blossom-aerial',
    'traditional-cultures-north': 'skardu-autumn-town-aerial', 'lahore-heritage-addon': 'lahore-wazir-khan-mosque-interior',
    'culture:buddhist': 'swat-river-valley-aerial', 'culture:wakhi': 'hunza-autumn-village-aerial',
    // Shimshal Pamir, wildlife
    'yak-safari-shimshal-pamir': 'generic-yaks', 'minglik-sar-climb': 'generic-mountaineers-snowy-ridge',
    'wildlife-deosai': 'deosai-sheosar-lake', 'wildlife-khunjerab': 'generic-ibex-snow-slope',
    // research & volunteer
    research: 'northern-pakistan-binoculars-explorer', 'v-glaciers': 'generic-glacier-crevasse-aerial',
    'v-snowleopard': 'generic-photographer-tripod-hilltop', 'v-orchard': 'hunza-orchard-rakaposhi-view',
    // seasons & more
    'season:0': 'generic-cherry-blossom-mountains', 'season:1': 'generic-mountaineers-snowy-ridge', 'season:2': 'hunza-autumn-kkh-aerial', 'season:3': 'hero-karakoram-gilgit-baltistan',
    'hunza-blossom-spring': 'generic-cherry-blossom-mountains', 'autumn-colours': 'hunza-autumn-kkh-aerial',
    'rush-lake': 'hunza-nagar-peaks-timelapse', 'food-culture': 'pakistan-tandoor-bread', 'family-honeymoon': 'rakaposhi-hunza-camp-view',
  },

  /* ---------------- JOURNEY EXPLORER: one tab per service (A–G + seasons + more) ---------------- */
  tabs: [
    { key: 'trek', icon: '🥾', label: 'Trekking', letter: 'A · Trekking & Hiking', title: 'Explore the legendary mountains of Pakistan', media: ['k2-base-camp', 'baltoro-concordia', 'rakaposhi'],
      text: 'From easy valley walks to high-altitude routes in the Karakoram and Himalaya. Beginners and experienced trekkers welcome. We match the route to your fitness and plans.',
      ticks: ['Experienced local trekking guides', 'Route planning & permits', 'Camping, meals & logistics', 'Safety & acclimatisation guidance'] },
    { key: 'sightseeing', icon: '🏞', label: 'Sightseeing', letter: 'B · Sightseeing & Scenic Tours', title: 'Discover the beauty of northern Pakistan', media: ['hunza-valley', 'attabad-lake', 'passu-cones'],
      text: 'Lakes, glaciers, forts and mountain villages, with comfortable travel, photography stops and real local experiences along the way.',
      ticks: ['Private car or 4x4 with mountain driver', 'Hand-picked hotels & guesthouses', 'Photography stops', 'Flexible day plans'] },
    { key: 'culture', icon: '🏛', label: 'Culture', letter: 'C · Cultural & Heritage Tours', title: 'Gandhara, Wakhi, Kalash & old Lahore', media: ['taxila', 'kalash-valleys', 'upper-hunza-wakhi'],
      text: 'Ancient Buddhist sites, living mountain cultures and Mughal heritage. Open a culture card to read more.',
      note: 'We believe the best way to understand a place is through its people. We travel respectfully and support local heritage.' },
    { key: 'climb', icon: '🧗', label: 'Climbing', letter: 'D · Mountain Climbing', title: 'Climb the peaks of Shimshal Pamir', media: ['minglik-sar-shimshal-peaks', 'shimshal-pass'],
      text: 'Minglik Sar and selected 5,000–6,000 m peaks, planned around route conditions, difficulty, permits and your experience.',
      ticks: ['Local mountain guides', 'Climbing & route planning', 'Expedition logistics & camping', 'Permit guidance'] },
    { key: 'yak', icon: '🐂', label: 'Yak Safari', letter: 'E · Yak Safari', title: 'Ride into the summer pastures of Shimshal', media: ['yaks', 'shimshal-valley'],
      text: 'Travel by yak through high pastures, stay with shepherd families and see how Shimshal people, their yaks and the mountains live together.',
      ticks: ['Traditional yak riding, where suitable', 'Shepherd settlements & hospitality', 'Shimshal Pamir landscapes', 'Learn about pastoral life'] },
    { key: 'wildlife', icon: '🦅', label: 'Wildlife', letter: 'F · Wildlife & Nature Photography', title: 'Discover the wild side of the Karakoram', media: ['wildlife-ibex', 'wildlife-brown-bear', 'wildlife-marmot'],
      text: 'For photographers, birdwatchers, nature lovers and filmmakers. Ibex, blue sheep, brown bears, marmots and eagles in their natural home.',
      ticks: ['No chasing or feeding wildlife', 'A safe, respectful distance', 'Protected-area rules followed'],
      note: 'Sightings cannot be guaranteed. They depend on season, weather and animal movements.' },
    { key: 'research', icon: '🔭', label: 'Research & Volunteer', letter: 'G · Research & Exploration', title: 'Explore the mountains beyond tourism', media: ['shimshal-pass', 'upper-hunza-wakhi'],
      text: 'Support for researchers, students and filmmakers, plus easy nature volunteer trips in Hunza. No experience needed: count wildlife, birds and butterflies with a local guide and a nature expert.',
      chips: ['🧊 Glaciers', '🌾 Traditional knowledge', '🏘 Community life', '🦌 Biodiversity', '🐂 Pastoral systems', '🎥 Documentaries'],
      note: 'Sightings go to eBird and iNaturalist, free public databases used by scientists. <b>We never publish where rare animals live.</b>' },
    { key: 'seasons', icon: '🗓', label: 'By season', letter: 'Seasonal travel', title: 'Northern Pakistan through the seasons', media: ['hunza-blossom', 'hunza-autumn', 'hunza-winter'],
      text: 'Blossom in spring, big treks in summer, golden autumn and quiet snowy winters. Every season has its own journey.' },
    { key: 'extra', icon: '✨', label: 'More', letter: 'More journeys', title: 'Even more ways to travel with us', media: ['nagar-hopar', 'naltar'],
      text: 'Rush Lake, Ghizer & Phander, food & culture, and relaxed trips for families and honeymooners.' },
  ],

  /* ---------------- SIGHTSEEING DESTINATIONS ---------------- */
  destinations: [
    { name: 'Hunza Valley', line: 'Forts, orchards and village life', video: 'hunza-altit-aerial', media: ['hunza-valley', 'hunza-blossom', 'hunza-autumn'], size: 'tall' },
    { name: 'Passu Cones', line: 'Cathedral-like peaks above the KKH', media: ['passu-cones'] },
    { name: 'Attabad Lake', line: 'A turquoise lake born in 2010', video: 'attabad-gorge', media: ['attabad-lake'] },
    { name: 'Gulmit Village', line: 'Wakhi village of Upper Hunza', media: ['gulmit', 'upper-hunza-wakhi'] },
    { name: 'Khunjerab Pass', line: '4,693 m, on the China border', media: ['khunjerab-pass'], size: 'wide' },
    { name: 'Skardu Valley', line: 'Sand dunes beneath snow peaks', video: 'skardu-kharpocho-fort', media: ['skardu', 'baltistan-culture'] },
    { name: 'Shangrila Lake', line: 'The “heaven on earth” of Skardu', media: ['shangrila-lake'] },
    { name: 'Deosai National Park', line: 'The “Land of Giants” plateau', media: ['deosai'], size: 'wide' },
    { name: 'Fairy Meadows', line: 'Pine meadows facing Nanga Parbat', video: 'nanga-parbat-fairy-meadows', media: ['fairy-meadows'], size: 'tall' },
    { name: 'Nanga Parbat viewpoints', line: 'The 8,126 m “Killer Mountain”', media: ['nanga-parbat'] },
    { name: 'Rakaposhi viewpoints', line: '7,788 m, rising straight from the road', video: 'rakaposhi-drone', media: ['rakaposhi'] },
  ],

  /* ---------------- CULTURAL & HERITAGE ---------------- */
  culture: [
    {
      id: 'buddhist', title: 'Buddhist Heritage & Archaeological Tours', sub: 'Explore the ancient Buddhist civilization of Pakistan',
      text: 'Discover monasteries, stupas and monuments of the ancient Gandhara civilization, and the historical, artistic and spiritual meaning of Buddhism in this region.',
      places: ['Taxila', 'Swat Valley'], media: ['taxila', 'swat-buddhist'],
      exp: ['Guided visits to archaeological sites', 'Ancient monasteries and stupas', 'Gandhara art and civilization', 'Photography of archaeological heritage'],
      pk: ['gandhara-buddhist-heritage', 'lahore-heritage-addon'],
    },
    {
      id: 'wakhi', title: 'Wakhi Cultural Experiences — Hunza & Shimshal', sub: 'Discover the living heritage of the Wakhi people',
      text: 'The Wakhi of Upper Hunza, especially Shimshal, have a rich heritage shaped by mountain life, farming, herding, their own language, music and strong community bonds.',
      places: ['Shimshal Valley', 'Gulmit', 'Upper Hunza', 'Passu'], media: ['upper-hunza-wakhi', 'shimshal-valley', 'gulmit'],
      exp: ['Wakhi food and hospitality', 'Village and home visits', 'Language, music and celebrations', 'Irrigation, orchards and terraces', 'Herding and pastoral life', 'Living with the mountains'],
      special: '<b>A special experience in Shimshal:</b> visit summer settlements and high pastures in the Pamir, where yak herding and mountain farming are still part of daily life.',
      pk: ['wakhi-culture-upper-hunza', 'yak-safari-shimshal-pamir'],
    },
    {
      id: 'kalash', title: 'Kalash Cultural Experiences — Chitral', sub: 'One of Pakistan’s most distinctive living cultures',
      text: 'The Kalash are known for their clothing, architecture, festivals, music and customs. Visits are arranged respectfully, with community consent and around festival dates.',
      places: ['Bumburet Valley', 'Rumbur Valley', 'Birir Valley'], media: ['kalash-valleys', 'chitral'],
      exp: ['Traditional Kalash villages', 'History and heritage', 'Clothing, crafts and architecture', 'Music and dances', 'Seasonal festivals', 'Local food and hospitality'],
      pk: ['kalash-valleys-tour'],
    },
    {
      id: 'traditional', title: 'Traditional Cultures of Northern Pakistan', sub: 'The heritage of mountain communities, and old Lahore',
      text: 'Hunza’s forts and orchards, Balti traditions and food in Skardu, the old settlements of Gulmit and Passu, and the Mughal architecture and food of Lahore.',
      places: ['Hunza Valley', 'Skardu & Baltistan', 'Gulmit & Passu', 'Lahore'], video: 'lahore-badshahi-drone', media: ['hunza-valley', 'baltistan-culture', 'lahore', 'gulmit'],
      pk: ['traditional-cultures-north', 'lahore-heritage-addon'],
    },
  ],

  /* ---------------- MORE JOURNEYS (earlier tours kept as extras) ---------------- */
  extras: [
    {
      id: 'rush-lake', cat: 'extra', name: 'Rush Lake Trek', days: 9, diff: 'hard', when: 'Jul – Sep', alt: '4,694 m', price: 1100, media: ['nagar-hopar', 'rakaposhi'],
      places: ['Hopar', 'Barpu Glacier', 'Rush Lake'],
      short: 'One of the highest alpine lakes in the world, facing Spantik and Malubiting.',
      pitch: 'Trek above Nagar’s Hopar glacier to a high alpine lake facing Spantik and Malubiting. From Rush Peak (5,098 m, optional) you can see K2 and the Gasherbrums on clear days.',
      diffNote: 'Hard: steep climbs along glaciers and nights above 4,000 m.',
      itin: ['Day 1: Fly to Gilgit, drive to Karimabad.', 'Day 2: Acclimatisation hike to Eagle’s Nest.', 'Day 3: Drive to Hopar, trek to Barpu side camp.', 'Day 4: Trek to Chidin Harai.', 'Day 5: Rush Lake high camp (4,694 m).', 'Day 6: Optional sunrise climb of Rush Peak.', 'Day 7: Descend to Hopar side camp.', 'Day 8: Trek out, drive to Karimabad.', 'Day 9: Gilgit → Islamabad.'],
      incl: ['Licensed high-altitude guide and porters', 'Full camping kit and all trek meals', 'First-aid kit and satellite phone', 'Hotels and transport'],
    },
    {
      id: 'ghizer-phander', cat: 'extra', name: 'Ghizer, Phander & Shandur Lakes', days: 6, diff: 'easy', when: 'Jun – Sep', alt: '≈ 3,700 m', price: 650, media: ['naltar', 'shangrila-lake'],
      places: ['Gupis', 'Phander', 'Shandur'],
      short: 'The “land of lakes”: trout rivers, blue pools and the highest polo ground in the world.',
      pitch: 'Head west from Gilgit into Ghizer, with trout rivers and blue pools at Khalti and Phander, up to Shandur, the highest polo ground in the world.',
      itin: ['Day 1: Gilgit → Gupis, stop at Khalti Lake.', 'Day 2: Gupis → Phander.', 'Day 3: Day trip to Shandur Pass.', 'Day 4: Village walk and trout lunch in Phander.', 'Day 5: Back to Gilgit.', 'Day 6: Fly Gilgit → Islamabad.'],
    },
    {
      id: 'food-culture', cat: 'extra', name: 'Food & Culture of Hunza and Baltistan', days: 7, diff: 'easy', when: 'Apr – Oct', alt: '≈ 2,900 m', price: 800, media: ['hunza-valley', 'baltistan-culture', 'upper-hunza-wakhi'],
      places: ['Karimabad', 'Passu', 'Skardu', 'Shigar'],
      short: 'Cook with local families: chapshuro, diram fitti, apricot soup, mamtu and butter tea.',
      pitch: 'Cook with local families and learn how Hunza and Balti people have lived and eaten for centuries.',
      itin: ['Day 1: Fly to Gilgit. Old bazaar food walk.', 'Day 2: Cooking class with a Hunza family.', 'Day 3: Altit: apricot drying, oil pressing, women-run cafés.', 'Day 4: Gulmit and Passu: homestay dinner and local music.', 'Day 5: Drive to Skardu. Balti dinner.', 'Day 6: Shigar: Balti cooking in a village home.', 'Day 7: Fly Skardu → Islamabad.'],
      incl: ['Private transport and local guide', 'Cooking classes and a homestay night', 'All meals', 'Hotels, twin share'],
    },
    {
      id: 'family-honeymoon', cat: 'extra', name: 'Hunza Family & Honeymoon Escape', days: 6, diff: 'easy', when: 'Apr – Oct', alt: '≈ 3,100 m', price: 600, media: ['attabad-lake', 'naltar', 'hunza-valley'],
      places: ['Naltar', 'Karimabad', 'Attabad Lake'],
      short: 'Short drives, good hotels and free time. Boat rides for kids, candlelit dinners for couples.',
      pitch: 'A gentle trip with short drives, good hotels and free time. Families get boat rides and lakeside picnics; couples can upgrade to boutique hotels and a private dinner facing Rakaposhi.',
      diffNote: 'Easy: good for children and older travellers.',
      itin: ['Day 1: Fly to Gilgit. Jeep to Naltar.', 'Day 2: Naltar’s coloured lakes. On to Hunza.', 'Day 3: Baltit and Altit forts.', 'Day 4: Attabad Lake boat ride, Hussaini bridge, Passu Cones.', 'Day 5: Free day.', 'Day 6: Gilgit → Islamabad.'],
      priceNote: 'per adult, family version; honeymoon version from about $900',
    },
  ],

  /* ---------------- NATURE VOLUNTEER TRIPS (Hunza) ---------------- */
  volunteer: [
    {
      id: 'v-snowleopard', vol: true, name: 'Snow Leopard & Ibex Camera Trips', where: 'Khunjerab National Park & Shimshal', days: 10, diff: 'hard', when: 'Oct – Nov', group: 8, price: 1900, icon: '🐆', media: ['wildlife-snow-leopard', 'wildlife-ibex', 'khunjerab-pass'],
      short: 'Look for tracks, set up wildlife cameras and count ibex and Marco Polo sheep with a telescope.',
      pitch: 'Snow leopards are very shy. You’ll help our guide and a local wildlife expert look for tracks, set up wildlife cameras where the Wildlife Department allows, and count ibex, blue sheep and Marco Polo sheep through a telescope.',
      diffNote: 'Hard: hikes of 5–12 km at 3,000–4,700 m. A slower “base team” option is available.',
      itin: ['Day 1: Training: cameras, GPS, safety and altitude.', 'Days 2–8: Hike into side valleys, set and check cameras, count animals. Evenings: sort photos.', 'Day 9: Rest, or visit a herders’ summer settlement.', 'Day 10: Results evening and goodbye.'],
      data: 'Photos and counts go to the Gilgit-Baltistan Wildlife Department and a conservation partner. We never publish where snow leopards were photographed.',
      incl: ['Training by our guide and nature expert', 'All field kit: cameras, GPS, telescopes', 'Guesthouse and camp stays, all meals', '4x4 transport and park fees', 'A share of your fee goes directly to the work'],
      excl: ['Travel to and from Hunza', 'Insurance with helicopter rescue', 'Personal trekking gear'],
      priceNote: 'indicative contribution, includes all field costs',
    },
    {
      id: 'v-birds', vol: true, name: 'Borith Lake Bird Count', where: 'Borith Lake, Passu & Hussaini', days: 6, diff: 'easy', when: 'Spring & autumn', group: 10, price: 900, icon: '🦆', media: ['wildlife-golden-eagle-birds', 'passu-cones'],
      short: 'Count ducks and migrating birds at dawn and dusk, then help clean up the lake.',
      pitch: 'Every spring and autumn, migrating birds rest at Borith Lake. You’ll count them at dawn and dusk, look for eagles on daytime walks, help with a lake clean-up and add your sightings to eBird.',
      diffNote: 'Easy to moderate: gentle walks at about 2,600 m.',
      itin: ['Day 1: Learn the common water birds and how to count a flock.', 'Days 2–5: Dawn and dusk counts, daytime walks, lake clean-up.', 'Day 6: Results and goodbye.'],
      data: 'All counts go on eBird, a free public bird database used by scientists worldwide.',
      incl: ['Binoculars and bird guides', 'Lakeside guesthouse, all meals', 'Local guide and bird expert', 'Transport in Hunza'],
    },
    {
      id: 'v-butterflies', vol: true, name: 'Butterfly & Wildflower Walks', where: 'Meadows above Passu & Ghulkin', days: 7, diff: 'moderate', when: 'Jul – Aug', group: 10, price: 1100, icon: '🦋', media: ['passu-cones', 'gulmit', 'wildlife-marmot'],
      short: 'Walk set routes through summer meadows and photograph every butterfly and flower you see.',
      pitch: 'In high summer the alpine meadows fill with flowers and Apollo butterflies. You’ll walk set routes, photograph every butterfly (no catching) and record flowers. Watch for golden marmots.',
      diffNote: 'Moderate: walks of 4–8 km at 3,000–4,500 m.',
      itin: ['Day 1: Learn to tell butterflies apart.', 'Days 2–6: Walk the same routes each day, record and upload to iNaturalist.', 'Day 7: Results and goodbye.'],
      data: 'Records go on iNaturalist, a free public nature database, with a summary to a university partner.',
    },
    {
      id: 'v-glaciers', vol: true, name: 'Glacier & Lake Watch', where: 'Passu & Ghulkin glaciers, Attabad Lake', days: 6, diff: 'moderate', when: 'Jun – Sep', group: 10, price: 900, icon: '🧊', media: ['attabad-lake', 'passu-cones', 'upper-hunza-wakhi'],
      short: 'Photograph glaciers from fixed points every year, so we can all see how fast they change.',
      pitch: 'Hunza’s glaciers are changing fast. You’ll walk to glacier edges with a guide, take photos from fixed points, map lake shores with GPS and meet village flood-watch volunteers.',
      diffNote: 'Moderate: glacier walking always with a guide and safety rope.',
      itin: ['Day 1: Glacier safety, GPS and photo-point training.', 'Days 2–5: Fixed-point photos, lake mapping, meet flood-watch volunteers.', 'Day 6: Results and goodbye.'],
      data: 'Photo sets and GPS points go to village disaster committees and are offered to researchers.',
    },
    {
      id: 'v-orchard', vol: true, name: 'Orchard & Clean Valley Week', where: 'Karimabad, Altit, Ganish & Gulmit', days: 5, diff: 'easy', when: 'Apr or Jul – Aug', group: 12, price: 550, icon: '🍑', media: ['hunza-blossom', 'hunza-valley'],
      short: 'Help families harvest apricots, plant trees and clean trails. Half work, half free time.',
      pitch: 'Our easiest trip, great for families. Half of each day you help harvest apricots, plant trees, clean trails and sort waste for recycling. The other half is free time.',
      diffNote: 'Easy: good for families and older travellers.',
      itin: ['Day 1: Welcome from the village organisation.', 'Days 2–4: Mornings helping, afternoons free.', 'Day 5: Community meal and goodbye.'],
      data: 'The village committee gets waste weights and the number of trees planted. Birds seen go on eBird.',
    },
  ],

  /* ---------------- SEASONS ---------------- */
  seasons: [
    { icon: '🌸', name: 'Spring — Hunza blossom', months: 'Late Mar – Apr', text: 'Apricot and other fruit trees turn the valleys pink and white. Orchards, village life and the spirit of spring.', media: ['hunza-blossom'], pk: ['hunza-blossom-spring'] },
    { icon: '☀️', name: 'Summer — Mountains & adventure', months: 'Jun – Sep', text: 'The season for treks, climbs and high places: K2 Base Camp, Baltoro, Shimshal Pass, Rakaposhi, Nanga Parbat and Shimshal Pamir.', media: ['k2-base-camp', 'fairy-meadows', 'deosai'], pk: ['k2-base-camp-trek', 'shimshal-pass-trek'] },
    { icon: '🍂', name: 'Autumn — Colours of the mountains', months: 'Mid Oct – mid Nov', text: 'Golden trees, traditional villages and spectacular mountain scenery across Hunza and the northern valleys.', media: ['hunza-autumn'], pk: ['autumn-colours'] },
    { icon: '❄️', name: 'Winter — Culture & scenery', months: 'Dec – Feb', text: 'The peaceful life of mountain villages, snowy landscapes and local culture, with travel plans suited to the season.', media: ['hunza-winter'], pk: ['winter-karakoram'] },
  ],

  /* ---------------- WHY CHOOSE US (client copy) ---------------- */
  why: [
    { icon: '🏔', t: 'Genuine local knowledge', d: 'Our connection with Shimshal and the wider Hunza region gives us real understanding of local culture, mountains and remote places.' },
    { icon: '🌿', t: 'Authentic experiences', d: 'We go beyond ordinary sightseeing, to local communities, traditional lifestyles and lesser-known mountain destinations.' },
    { icon: '🧗', t: 'Specialised adventures', d: 'From the legendary Baltoro to climbing and yak safaris in Shimshal Pamir.' },
    { icon: '♻️', t: 'Responsible tourism', d: 'Respectful contact with communities, and responsible travel in nature and wildlife habitats.' },
    { icon: '🧭', t: 'Personal travel planning', d: 'Every traveller is different. We shape each journey around your interests, experience and preferences.' },
    { icon: '🤝', t: 'Local community connections', d: 'We value the local guides, porters, drivers and families who make every journey meaningful.' },
    { icon: '❤️', t: 'A passion for the mountains', d: 'Our love for the Karakoram and its people inspires us to share its beauty with the world.' },
  ],

  /* ---------------- PRACTICAL INFO ---------------- */
  info: [
    { icon: '✈️', t: 'Getting here', d: 'Fly Islamabad → Gilgit or Skardu (about 1 hour). Flights need clear weather, so we always plan a buffer day and a road backup.' },
    { icon: '🛂', t: 'Visa & permits', d: 'Most visitors need a Pakistan e-visa. Restricted treks and climbs (K2, Shimshal peaks) need permits, which we arrange.' },
    { icon: '⛰', t: 'Altitude', d: 'Hunza and Skardu sit at about 2,000–2,500 m. We go up slowly. Drink plenty of water and tell your guide if you feel unwell.' },
    { icon: '👕', t: 'What to wear', d: 'Loose clothes that cover shoulders and knees, warm layers for evenings, a sun hat and good walking shoes.' },
    { icon: '💵', t: 'Money', d: 'Bring clean USD or EUR notes. ATMs work in Gilgit, Hunza and Skardu but can run out. Most places take cash only.' },
    { icon: '📶', t: 'Phone & internet', d: '4G in the main towns. No signal on treks, in Shimshal Pamir or Deosai. Our guides carry a satellite phone.' },
  ],

  /* ---------------- FAQ ---------------- */
  faq: [
    { q: 'Is northern Pakistan safe for tourists?', a: 'Yes. The main valleys (Hunza, Nagar, Skardu, Shimshal) are peaceful and very welcoming. The real risks are roads, weather and altitude, and we plan carefully around all three. Please also check your own government’s travel advice.' },
    { q: 'Do I need a special permit?', a: 'Not for most tours. Treks and climbs in restricted zones (K2, Baltoro, some Shimshal peaks) need permits, which we arrange. Book 2–3 months ahead. Chitral and Kalash visits need a simple registration that we handle.' },
    { q: 'What is a yak safari like?', a: 'You walk or ride gentle, local yaks with Shimshal herders through high summer pastures, sleep in shepherd huts or tents and share meals with herding families. Riding is offered where suitable; you can always walk.' },
    { q: 'Do I need climbing experience for Minglik Sar or the Shimshal peaks?', a: 'For trekking peaks you should be a fit hiker who has used crampons before. We can add a skills day. Higher and more technical peaks need real mountaineering experience. Tell us your background and we’ll suggest the right peak.' },
    { q: 'What if my flight to Gilgit or Skardu is cancelled?', a: 'This happens often, because these flights need clear weather. Every trip has a buffer day, and we can switch to the road. Extra hotel nights or road transfers are charged at cost.' },
    { q: 'Will I see snow leopards or bears?', a: 'Sightings can never be guaranteed. Brown bears and marmots are seen often in Deosai in summer; ibex and blue sheep are common in Khunjerab and the Pamir. Snow leopards are rare and shy.' },
    { q: 'How fit do I need to be?', a: 'Easy trips: you can walk for an hour or two. Moderate: 4–6 hours of hill walking. Hard treks: you train for a few months and can walk 6–8 hours, several days in a row.' },
    { q: 'Can you help with research or film projects?', a: 'Yes. Tell us about your project. We help with local access, guides, logistics and contacts. Permits depend on the project and the relevant authorities.' },
    { q: 'Can women travel with you?', a: 'Of course. Wear loose clothes that cover arms and legs. A headscarf is only needed in mosques and is appreciated in conservative villages.' },
    { q: 'How do I book?', a: 'Message us on WhatsApp (+92 319 5881466) or email whitehorntravels@gmail.com with your dates and interests. We reply with a plan and an exact quote.' },
  ],

  /* ---------------- GALLERY (White Horn's own trip photos) ---------------- */
  gallery: [
    { img: 'k2-face', cap: 'K2, 8,611 m' },
    { img: 'team-k2-selfie', cap: 'At K2 Base Camp' },
    { img: 'trango-towers', cap: 'Trango Towers' },
    { img: 'tent-view-k2', cap: 'Morning view from the tent' },
    { img: 'camp-lunch', cap: 'Lunch on the Baltoro' },
    { img: 'shepherd-flock', cap: 'Shepherds in the high pastures' },
    { img: 'trek-group', cap: 'The team' },
    { img: 'sunrise-peaks', cap: 'First light on the peaks' },
    { img: 'flag-camp', cap: 'Base camp' },
    { img: 'glacier-trekker', cap: 'On the glacier' },
    { img: 'tent-selfie', cap: 'Camp life' },
    { img: 'k2-basecamp-flags', cap: 'We made it!' },
  ],
};
