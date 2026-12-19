/* ============================================================
   All site content lives here. Edit text, prices and photos in
   this file. Photo names refer to files in assets/img/ (no .jpg).
   Prices are the low end of the indicative range from research,
   in USD per person.
   ============================================================ */
window.SITE = {
  contactEmail: 'hello@whitehorntours.example',

  defaults: {
    incl: ['Private car or 4x4 jeep with an experienced mountain driver', 'English-speaking local guide', 'Hotels or guesthouses, twin share', 'Entry tickets for forts and parks on the route', 'Airport pickup and drop-off in Gilgit or Skardu'],
    excl: ['International flights and Pakistan visa', 'Travel insurance (with helicopter rescue for treks)', 'Tips, drinks, laundry and shopping', 'Extra nights caused by flight cancellations or landslides'],
  },

  /* ---------------- TOURS ----------------
     cat: tour | trek | season      diff: easy | moderate | hard   */
  tours: [
    {
      id: 'hunza-khunjerab', cat: 'tour', name: 'Hunza & Khunjerab Classic', days: 7, diff: 'easy', when: 'Apr – Oct', alt: '4,693 m', price: 750, img: 'hunza-frame-5', icon: '🏰',
      route: 'Gilgit → Karimabad → Passu → Khunjerab Pass',
      short: 'Old forts, turquoise Attabad Lake, the Passu Cones and the China border at 4,693 m.',
      pitch: 'See the best of Hunza: the old Baltit and Altit forts, the turquoise Attabad Lake and the jagged Passu Cones. Then drive the Karakoram Highway up to the Pakistan–China border, one of the highest paved border crossings in the world.',
      diffNote: 'Easy: short walks to forts, viewpoints and the Hussaini bridge. You sleep at about 2,500 m.',
      itin: ['Day 1: Fly Islamabad → Gilgit. Drive to Karimabad with a stop at the Rakaposhi viewpoint.', 'Day 2: Baltit Fort, Altit Fort, the old bazaar and sunset at Eagle’s Nest.', 'Day 3: Along Attabad Lake (boat ride optional) to Gulmit and Passu. Hussaini bridge and Borith Lake.', 'Day 4: Day trip to Khunjerab Pass. Look for yaks and marmots on the way.', 'Day 5: Easy walk to the Passu Glacier viewpoint. Back to Karimabad.', 'Day 6: Nagar Valley: Hopar village and glacier viewpoint. Drive to Gilgit.', 'Day 7: Fly Gilgit → Islamabad.'],
      incl: ['Private car and local guide', 'Hotels, twin share', 'Fort tickets and Khunjerab National Park fee', 'Gilgit airport transfers'],
      excl: ['Islamabad–Gilgit flight (we can add it)', 'Insurance, tips, drinks', 'Extra nights from flight cancellations'],
    },
    {
      id: 'grand-karakoram', cat: 'tour', name: 'Grand Karakoram Explorer', days: 12, diff: 'easy', when: 'May – Oct', alt: '4,693 m', price: 1600, img: 'pyramid-peak', icon: '🗺',
      route: 'Hunza · Skardu · Shigar · Khaplu · Deosai',
      short: 'Our flagship trip: both halves of Gilgit-Baltistan, from Hunza’s forts to Baltistan’s palaces.',
      pitch: 'Our flagship tour of both halves of Gilgit-Baltistan: green Hunza and Tibetan-flavoured Baltistan. Forts, glaciers, high lakes, a cold desert and the Deosai plateau, the “Land of Giants”.',
      diffNote: 'Easy: some long driving days, but very little walking.',
      itin: ['Day 1: Arrive Islamabad. Faisal Mosque and Daman-e-Koh.', 'Day 2: Fly to Gilgit, drive to Karimabad.', 'Day 3: Baltit and Altit forts, sunset at Eagle’s Nest.', 'Day 4: Attabad Lake, Hussaini bridge, Passu.', 'Day 5: Khunjerab Pass day trip.', 'Day 6: Back to Gilgit. Kargah Buddha and the old bazaar.', 'Day 7: Drive the Indus road to Skardu.', 'Day 8: Shigar Fort and the Katpana cold desert.', 'Day 9: Khaplu Palace, Chaqchan Mosque, Manthokha waterfall.', 'Day 10: Kachura lakes. In season: jeep to Deosai and Sheosar Lake.', 'Day 11: Fly Skardu → Islamabad.', 'Day 12: Departure.'],
      incl: ['Two domestic flights', 'Private transport and local guide', 'Hotels with breakfast and dinner in the north', 'One Islamabad hotel night', 'All fort tickets, Khunjerab and Deosai park fees'],
      priceNote: 'indicative; boutique palace hotels cost more',
    },
    {
      id: 'baltistan-heritage', cat: 'tour', name: 'Baltistan Heritage: Skardu, Shigar & Khaplu', days: 6, diff: 'easy', when: 'Apr – Oct', alt: '≈ 3,000 m', price: 700, img: 'sunrise-peaks', icon: '🕌',
      route: 'Skardu → Shigar → Khaplu',
      short: 'Sleep near restored royal palaces, walk apricot orchards and see sand dunes below snow peaks.',
      pitch: 'Sleep in restored royal palaces and walk through apricot orchards in Baltistan’s old kingdoms. A slow, cultural trip with time for Balti villages, wooden mosques and the sand dunes of the cold desert.',
      itin: ['Day 1: Fly to Skardu. Kharpocho Fort and the Manthal Buddha Rock.', 'Day 2: Shigar Fort, Amburik Mosque, sunset at the cold desert.', 'Day 3: Drive to Khaplu. Khaplu Palace and Chaqchan Mosque.', 'Day 4: Hushe valley road for views of Masherbrum (K1).', 'Day 5: Manthokha waterfall and the Kachura lakes. Night in Skardu.', 'Day 6: Fly Skardu → Islamabad.'],
    },
    {
      id: 'deosai-astore', cat: 'tour', name: 'Deosai Plateau & Astore Jeep Safari', days: 7, diff: 'easy', when: 'Late Jun – mid Sep', alt: '≈ 4,200 m', price: 850, img: 'trek-lake', icon: '🚙',
      route: 'Skardu → Deosai → Astore → Rama',
      short: 'Cross one of the highest plateaus on Earth, home of the Himalayan brown bear, then drop into green Astore.',
      pitch: 'Cross Deosai, one of the highest plateaus in the world and home to the Himalayan brown bear. Then drop into the quiet green valleys of Astore and Rama, with Nanga Parbat behind you.',
      diffNote: 'Easy to moderate: long, bumpy jeep days and short walks up high.',
      itin: ['Day 1: Fly to Skardu. Kachura Lake.', 'Day 2: Jeep up to Deosai. Sheosar Lake and Bara Pani. Camp under the stars.', 'Day 3: Cross the plateau via Chilam to Astore. Guesthouse in Rama.', 'Day 4: Rama Meadows and a 3-hour walk to Rama Lake.', 'Day 5: Rattu valley by jeep (route depends on road access).', 'Day 6: Drive Astore → Gilgit.', 'Day 7: Fly Gilgit → Islamabad.'],
    },
    {
      id: 'ghizer-phander', cat: 'tour', name: 'Ghizer, Phander & Shandur Lakes', days: 6, diff: 'easy', when: 'Jun – Sep', alt: '≈ 3,700 m', price: 650, img: 'shepherd-flock', icon: '🐎',
      route: 'Gilgit → Gupis → Phander → Shandur',
      short: 'The “land of lakes”: trout rivers, blue pools and the highest polo ground in the world.',
      pitch: 'Head west from Gilgit into Ghizer, the “land of lakes”, with trout rivers and blue pools at Khalti and Phander. You reach Shandur, the highest polo ground in the world. Its polo festival is usually held in early July.',
      itin: ['Day 1: Gilgit → Gupis, with a stop at Khalti Lake.', 'Day 2: Gupis → Phander. Afternoon by Phander Lake.', 'Day 3: Day trip to Shandur Pass. In festival week, watch the polo.', 'Day 4: Village walk and trout lunch in Phander.', 'Day 5: Back to Gilgit. Optional visit to Yasin valley.', 'Day 6: Fly Gilgit → Islamabad.'],
    },
    {
      id: 'food-culture', cat: 'tour', name: 'Food & Culture of Hunza and Baltistan', days: 7, diff: 'easy', when: 'Apr – Oct', alt: '≈ 2,900 m', price: 800, img: 'camp-lunch', icon: '🍲',
      route: 'Gilgit → Karimabad → Passu → Skardu → Shigar',
      short: 'Cook with local families. Chapshuro, diram fitti, apricot soup, mamtu and butter tea.',
      pitch: 'Cook with local families and learn how Hunza and Balti people have lived and eaten for centuries. Taste chapshuro, diram fitti, harissa, mamtu, apricot oil and buckwheat bread.',
      itin: ['Day 1: Fly to Gilgit. Old bazaar food walk.', 'Day 2: Cooking class with a Hunza family.', 'Day 3: Altit: apricot drying, oil pressing, women-run cafés and crafts.', 'Day 4: Gulmit and Passu: village homestay dinner and local music.', 'Day 5: Drive to Skardu. Balti dinner.', 'Day 6: Shigar: Balti cooking in a village home and orchard visit.', 'Day 7: Fly Skardu → Islamabad.'],
      incl: ['Private transport and local guide', 'Cooking classes and a homestay night', 'All meals', 'Hotels, twin share'],
    },

    /* ---------- TREKS ---------- */
    {
      id: 'k2-concordia', cat: 'trek', name: 'K2 Base Camp & Concordia Trek', days: 20, diff: 'hard', when: 'Late Jun – Aug', alt: '≈ 5,000 m', price: 2400, img: 'k2-basecamp-flags', icon: '🏔',
      route: 'Skardu → Askole → Baltoro Glacier → Concordia → K2 BC',
      short: 'The trek of a lifetime to the “Throne Room of the Mountain Gods”, with four 8,000 m peaks in view.',
      pitch: 'Walk up the Baltoro Glacier to Concordia, the “Throne Room of the Mountain Gods”. Four of the world’s fourteen 8,000-metre peaks are in view, including K2. You can add the Gondogoro La pass (5,585 m) for experienced trekkers.',
      diffNote: 'Hard: about 180 km on rocky glacier, 6–8 hours a day, camping at 4,000–5,000 m for over a week. Restricted zone: permit needed, which we arrange. Apply 2–3 months ahead.',
      itin: ['Day 1: Arrive Islamabad. Briefing and permits.', 'Day 2: Fly to Skardu (2-day road backup).', 'Day 3: Gear check and final briefing.', 'Day 4: Jeep to Askole / Jhola.', 'Days 5–7: Trek to Paiju (3,400 m), with a rest day.', 'Days 8–10: Onto the Baltoro: Khoburtse, Urdukas, Goro II.', 'Day 11: Concordia (≈ 4,600 m).', 'Day 12: Day trip to K2 Base Camp and the Gilkey Memorial.', 'Day 13: Spare day, or the Gondogoro La option.', 'Days 14–17: Trek back down to Askole.', 'Day 18: Jeep to Skardu. Celebration dinner.', 'Days 19–20: Fly to Islamabad and depart.'],
      incl: ['Trekking permit and CKNP park fee', 'Licensed high-altitude guide, cook and kitchen team', 'Porters on fair, regulated wages with insurance and gear', 'All camping kit and full board on trek', 'Domestic flights, jeeps and hotels', 'Satellite phone, medical kit and oxygen'],
      excl: ['International flights and visa', 'Insurance with helicopter rescue (required)', 'Crew tips (budget about $150–250)', 'Extra days from weather or permit delays'],
      priceNote: 'indicative, local all-inclusive; permit fees still being revised by GB government',
    },
    {
      id: 'fairy-meadows', cat: 'trek', name: 'Fairy Meadows & Nanga Parbat Base Camp', days: 6, diff: 'moderate', when: 'Jun – Sep', alt: '≈ 3,970 m', price: 600, img: 'night-peak', icon: '🌲',
      route: 'Gilgit → Raikot Bridge → Fairy Meadows → Beyal → Base Camp',
      short: 'Wake up in a log cabin facing the north face of Nanga Parbat, the world’s ninth-highest mountain.',
      pitch: 'Wake up in a log cabin in front of the north face of Nanga Parbat, the ninth-highest mountain in the world. Then walk through pine forest and past Beyal Camp to the foot of the Raikot Glacier.',
      diffNote: 'Moderate: a 2–3 hour climb to Fairy Meadows, and one 6–8 hour day to the base camp viewpoint.',
      itin: ['Day 1: Gilgit → Raikot Bridge. Jeep up the famous narrow road, then hike 2–3 h to Fairy Meadows.', 'Day 2: Rest and acclimatise. Walk to Reflection Lake.', 'Day 3: Hike to Beyal Camp and the Nanga Parbat base camp viewpoint.', 'Day 4: Spare day for weather, or a walk to the Raikot Glacier.', 'Day 5: Down to Raikot and drive to Gilgit.', 'Day 6: Fly Gilgit → Islamabad.'],
      incl: ['Raikot jeep and a porter for your main bag', 'Cabin or camping and all meals at Fairy Meadows', 'Local guide and transport'],
    },
    {
      id: 'rakaposhi-patundas', cat: 'trek', name: 'Rakaposhi Base Camp & Patundas', days: 8, diff: 'moderate', when: 'Jun – Sep', alt: '≈ 4,200 m', price: 800, img: 'glacier-trekker', icon: '🥾',
      route: 'Minapin → Tagaphari → Passu Glacier → Patundas',
      short: 'Two of Hunza’s best short treks, with the Passu Cones, Batura and Shishpar in one view.',
      pitch: 'Two of Hunza’s best short treks: up the Minapin glacier to the foot of Rakaposhi (7,788 m), then across Passu Glacier to Patundas meadow, with the Passu Cones, the Batura peaks and Shishpar in one view.',
      diffNote: 'Moderate: 4–6 hour hiking days and one guided glacier crossing.',
      itin: ['Day 1: Fly to Gilgit, drive to Minapin.', 'Day 2: Trek to Hapakun (≈ 4 h).', 'Day 3: Trek to Tagaphari, Rakaposhi Base Camp.', 'Day 4: Down to Minapin, drive to Passu.', 'Day 5: Borith Lake, cross Passu Glacier, camp at Luzdhur.', 'Day 6: Climb to Patundas meadow (≈ 4,200 m).', 'Day 7: Descend to Passu, drive to Karimabad.', 'Day 8: Gilgit → Islamabad.'],
      incl: ['Licensed trekking guide, porters and kitchen team', 'Tents and all meals on trek', 'Glacier rope and safety kit', 'Hotels and transport'],
    },
    {
      id: 'rush-lake', cat: 'trek', name: 'Rush Lake Trek', days: 9, diff: 'hard', when: 'Jul – Sep', alt: '4,694 m', price: 1100, img: 'flag-camp', icon: '🏕',
      route: 'Hopar → Barpu Glacier → Rush Lake → Rush Peak',
      short: 'One of the highest alpine lakes in the world, facing Spantik and Malubiting, with K2 visible on clear days.',
      pitch: 'Trek above Nagar’s Hopar glacier to a high alpine lake facing Spantik and Malubiting. From Rush Peak (5,098 m, optional) you can see K2 and the Gasherbrums on clear days, without the long Baltoro approach.',
      diffNote: 'Hard: steep climbs along glaciers and nights above 4,000 m. The Rush Peak scramble is optional.',
      itin: ['Day 1: Fly to Gilgit, drive to Karimabad.', 'Day 2: Acclimatisation hike to Eagle’s Nest.', 'Day 3: Drive to Hopar, trek to Barpu side camp.', 'Day 4: Trek to Chidin Harai / Shishkin.', 'Day 5: Rush Lake high camp (4,694 m).', 'Day 6: Optional sunrise climb of Rush Peak (5,098 m).', 'Day 7: Descend to Hopar side camp.', 'Day 8: Trek out to Hopar, drive to Karimabad.', 'Day 9: Gilgit → Islamabad.'],
      incl: ['Licensed high-altitude guide and porters', 'Full camping kit and all trek meals', 'Oxygen, first-aid kit and satellite phone', 'Hotels and transport'],
    },

    /* ---------- SEASONS & SPECIAL ---------- */
    {
      id: 'autumn-photo', cat: 'season', name: 'Golden Autumn Photography Tour', days: 9, diff: 'easy', when: 'Mid Oct – mid Nov', alt: '≈ 3,000 m', price: 1200, img: 'hunza-autumn', icon: '📷', group: 6,
      route: 'Hunza · Nagar · Skardu · Shigar · Khaplu',
      short: 'Poplars turn gold and red under fresh snow. Timed for golden-hour light, with a photographer-guide.',
      pitch: 'Poplar and apricot trees turn gold, red and orange against blue skies and fresh snow on the peaks. A small group of six at most, timed for golden-hour light, with a photographer-guide.',
      diffNote: 'Easy, with early starts for sunrise.',
      itin: ['Day 1: Fly to Gilgit, drive to Karimabad.', 'Day 2: Sunrise at Eagle’s Nest: Rakaposhi, Ultar and Lady Finger.', 'Day 3: Passu Cones at sunrise, Hussaini bridge, Borith Lake.', 'Day 4: Gulmit and Ghulkin glacier. Night-sky shoot over Attabad Lake.', 'Day 5: Nagar: Hopar glacier and autumn terraces.', 'Day 6: Drive to Skardu.', 'Day 7: Shigar Fort and the cold-desert dunes at sunset.', 'Day 8: Khaplu Palace and the Saling villages.', 'Day 9: Fly Skardu → Islamabad.'],
    },
    {
      id: 'cherry-blossom', cat: 'season', name: 'Cherry Blossom Spring Tour', days: 8, diff: 'easy', when: 'Late Mar – mid Apr', alt: '≈ 2,900 m', price: 850, img: 'hunza-frame-14', icon: '🌸',
      route: 'Hunza · Nagar · Skardu · Shigar',
      short: 'For a few weeks each spring the terraced villages turn pink and white. We follow the bloom.',
      pitch: 'For a few weeks each spring, Hunza’s terraced villages turn pink and white with cherry and apricot blossom under snow-capped peaks. This tour follows the bloom from Hunza to Baltistan. We set exact dates in January from the weather.',
      itin: ['Day 1: Fly to Gilgit, drive to Karimabad.', 'Day 2: Blossom walk through Altit and Karimabad. Baltit Fort.', 'Day 3: Nagar: blossom in Hopar and Minapin.', 'Day 4: Upper Hunza: Gulmit, Passu and Hussaini orchards.', 'Day 5: Drive the Indus road to Skardu.', 'Day 6: Shigar orchards and fort.', 'Day 7: Kachura lakes and Skardu blossom villages.', 'Day 8: Fly Skardu → Islamabad.'],
    },
    {
      id: 'winter', cat: 'season', name: 'Winter in the Karakoram', days: 6, diff: 'easy', when: 'Dec – Feb', alt: 'up to 4,693 m', price: 650, img: 'k2-face', icon: '❄️',
      route: 'Karimabad · Passu · Khunjerab · Naltar',
      short: 'Snowy villages, frozen Borith Lake, hot apricot soup and almost no other tourists.',
      pitch: 'Snowy villages, frozen Borith Lake, hot apricot soup and almost no other tourists. Add a day of beginner skiing in Naltar or snowshoeing around Passu.',
      diffNote: 'Easy, but cold: nights drop below −10 °C. Winter flights are often cancelled, so we keep buffer days.',
      itin: ['Day 1: Fly to Gilgit, drive to Karimabad.', 'Day 2: Karimabad in snow: forts and a village walk.', 'Day 3: Passu and frozen Borith Lake. Ice-skating if safe.', 'Day 4: Khunjerab Pass if the road is clear, or a Gulmit homestay.', 'Day 5: Naltar ski slope or Gilgit sightseeing.', 'Day 6: Fly Gilgit → Islamabad.'],
      incl: ['Heated hotels', '4x4 with snow chains', 'Breakfast and dinner', 'Local guide'],
    },
    {
      id: 'family-honeymoon', cat: 'season', name: 'Hunza Family & Honeymoon Escape', days: 6, diff: 'easy', when: 'Apr – Oct', alt: '≈ 3,100 m', price: 600, img: 'hunza-frame-9', icon: '💛',
      route: 'Naltar · Karimabad · Attabad Lake',
      short: 'Short drives, good hotels and free time. Boat rides for kids, candlelit dinners for couples.',
      pitch: 'A gentle, comfortable trip with short drives, good hotels and plenty of free time. Families get boat rides, ponies and lakeside picnics. Couples can upgrade to boutique hotels and a private candlelit dinner facing Rakaposhi.',
      diffNote: 'Easy: good for children and older travellers.',
      itin: ['Day 1: Fly to Gilgit. Jeep to Naltar valley, pine forest walk.', 'Day 2: Naltar’s coloured lakes. On to Hunza.', 'Day 3: Baltit Fort, Altit Fort and royal garden, café street.', 'Day 4: Attabad Lake boat ride, Hussaini bridge, Passu Cones.', 'Day 5: Free day. Eagle’s Nest sunset or a private dinner.', 'Day 6: Gilgit → Islamabad.'],
      priceNote: 'per adult, family version; the honeymoon version starts around $900',
    },
  ],

  /* ---------------- NATURE VOLUNTEER TRIPS (Hunza) ---------------- */
  volunteer: [
    {
      id: 'v-snowleopard', vol: true, name: 'Snow Leopard & Ibex Camera Trips', where: 'Khunjerab National Park & Shimshal', days: 10, diff: 'hard', when: 'Oct – Nov', group: 8, price: 1900, img: 'pyramid-peak', icon: '🐆',
      short: 'Look for tracks, set up wildlife cameras and count ibex and Marco Polo sheep with a telescope.',
      pitch: 'Snow leopards are very shy, and there may be only a few hundred left in all of Pakistan. You’ll help our guide and a local wildlife expert look for tracks, set up wildlife cameras where the Wildlife Department allows, and count ibex, blue sheep and Marco Polo sheep through a telescope. Every evening, you sort the camera photos together.',
      diffNote: 'Hard: hikes of 5–12 km at 3,000–4,700 m. A slower “base team” option is available.',
      itin: ['Day 1: Training: cameras, GPS, safety and altitude.', 'Days 2–8: Hike into side valleys. Look for tracks and droppings, set and check cameras, count animals on the slopes. Evenings: sort photos.', 'Day 9: Rest, or visit a herders’ summer settlement.', 'Day 10: Results evening and goodbye.'],
      data: 'Photos and counts go to the Gilgit-Baltistan Wildlife Department and a conservation partner. Animal counts are shared with the local village organisation. We never publish where snow leopards were photographed.',
      incl: ['Training by our guide and nature expert', 'All field kit: cameras, GPS, telescopes', 'Guesthouse and camp stays, all meals', '4x4 transport and park fees', 'A share of your fee goes directly to the work'],
      excl: ['Travel to and from Hunza', 'Insurance with helicopter rescue', 'Personal trekking gear'],
      priceNote: 'indicative contribution, includes all field costs',
    },
    {
      id: 'v-birds', vol: true, name: 'Borith Lake Bird Count', where: 'Borith Lake, Passu & Hussaini', days: 6, diff: 'easy', when: 'Spring & autumn', group: 10, price: 900, img: 'trek-lake', icon: '🦆',
      short: 'Count ducks and migrating birds at dawn and dusk, then help clean up the lake.',
      pitch: 'Every spring and autumn, migrating birds stop to rest at Borith Lake. You’ll count them at dawn and dusk from set points, look for eagles and vultures on daytime walks, help with a lake clean-up and add everything you saw to eBird each evening.',
      diffNote: 'Easy to moderate: gentle walks around the lake at about 2,600 m.',
      itin: ['Day 1: Learn the common water birds and how to count a flock.', 'Days 2–5: Dawn and dusk bird counts. Daytime walks for eagles and mountain birds. Lake clean-up. Evening: enter counts online.', 'Day 6: Results and goodbye.'],
      data: 'All counts go on eBird, a free public bird database used by scientists worldwide. A yearly summary goes to wildlife authorities. Counting every year builds the long-term record the lake doesn’t have yet.',
      incl: ['Binoculars and bird guides', 'Lakeside guesthouse, all meals', 'Local guide and bird expert', 'Transport in Hunza'],
    },
    {
      id: 'v-butterflies', vol: true, name: 'Butterfly & Wildflower Walks', where: 'Meadows above Passu & Ghulkin', days: 7, diff: 'moderate', when: 'Jul – Aug', group: 10, price: 1100, img: 'night-peak', icon: '🦋',
      short: 'Walk set routes through summer meadows and photograph every butterfly and flower you see.',
      pitch: 'In high summer the alpine meadows fill with flowers and with Apollo butterflies, which have white wings with red spots. You’ll walk set routes, photograph every butterfly (no catching) and record flowers in marked squares. Keep an eye out for golden marmots.',
      diffNote: 'Moderate: walks of 4–8 km at 3,000–4,500 m.',
      itin: ['Day 1: Learn to tell butterflies apart and photograph them without catching.', 'Days 2–6: Walk the same routes each day, recording every butterfly. Photograph flowers. Upload to iNaturalist.', 'Day 7: Results and goodbye.'],
      data: 'Records go on iNaturalist, a free public nature database. A summary goes to a university partner. Over the years they show how high meadows are changing with climate and grazing.',
    },
    {
      id: 'v-glaciers', vol: true, name: 'Glacier & Lake Watch', where: 'Passu & Ghulkin glaciers, Attabad Lake', days: 6, diff: 'moderate', when: 'Jun – Sep', group: 10, price: 900, img: 'glacier-trekker', icon: '🧊',
      short: 'Photograph glaciers from fixed points every year, so we can all see how fast they are changing.',
      pitch: 'Hunza’s glaciers are changing fast. You’ll walk to glacier edges with a guide, take photos from fixed points so they can be compared year after year, map lake shores with GPS and meet the village volunteers who watch for floods.',
      diffNote: 'Moderate: glacier walking is always with a guide and safety rope.',
      itin: ['Day 1: Glacier safety, GPS and photo-point training.', 'Days 2–5: Walk to glacier edges, take fixed-point photos, map lake edges, record meltwater streams. Meet village flood-watch volunteers.', 'Day 6: Results and goodbye.'],
      data: 'Photo sets and GPS points go to village disaster committees and are offered to researchers. This trip is mostly about watching and recording, so you see the changes with your own eyes.',
    },
    {
      id: 'v-orchard', vol: true, name: 'Orchard & Clean Valley Week', where: 'Karimabad, Altit, Ganish & Gulmit', days: 5, diff: 'easy', when: 'Apr or Jul – Aug', group: 12, price: 550, img: 'hunza-frame-14', icon: '🍑',
      short: 'Help families harvest apricots, plant trees and clean trails. Half work, half free time.',
      pitch: 'Our easiest trip, and great for families. You spend half of each day helping: harvesting and drying apricots with local families, planting trees, cleaning trails and riverbanks, and sorting waste for recycling. The other half is free time to explore.',
      diffNote: 'Easy: good for families and older travellers.',
      itin: ['Day 1: Welcome from the village organisation.', 'Days 2–4: Mornings: apricot harvest, tree planting, trail clean-up, recycling. Afternoons: free to explore.', 'Day 5: Community meal and goodbye.'],
      data: 'The village committee gets the waste weights and the number of trees planted. Birds seen in the orchards go on eBird.',
    },
  ],

  /* ---------------- PLACES ---------------- */
  places: [
    { name: 'Hunza', line: 'Forts, apricot orchards, Attabad Lake', img: 'hunza-frame-5', size: 'tall' },
    { name: 'K2 & Baltoro', line: 'The world’s second-highest mountain', img: 'k2-clouds' },
    { name: 'Skardu & Shigar', line: 'Palaces, cold desert, Kachura lakes', img: 'sunrise-peaks' },
    { name: 'Deosai', line: 'The “Land of Giants” plateau', img: 'trek-lake' },
    { name: 'Fairy Meadows', line: 'Log cabins facing Nanga Parbat', img: 'night-peak', size: 'wide' },
    { name: 'Trango Towers', line: 'Granite spires above the Baltoro', img: 'trango-towers' },
    { name: 'Khunjerab Pass', line: '4,693 m, on the China border', img: 'pyramid-peak', size: 'wide' },
    { name: 'Passu & Gulmit', line: 'Cathedral peaks and suspension bridges', img: 'hunza-frame-9' },
    { name: 'Attabad Lake', line: 'A turquoise lake born in 2010', img: 'hunza-frame-14' },
  ],

  /* ---------------- WHY US ---------------- */
  why: [
    { icon: '🏔', t: 'Born here, not just based here', d: 'Our guides, drivers and cooks come from Hunza, Nagar and Baltistan. They speak Burushaski, Wakhi, Shina or Balti.' },
    { icon: '🤝', t: 'Fair to our porters', d: 'Official wages or better, legal load limits, proper boots, tents and insurance for every porter.' },
    { icon: '👥', t: 'Small groups', d: 'Private trips or 12 guests at most (6 on photography tours). Less crowd, more connection.' },
    { icon: '🛰', t: 'Safety first', d: 'No night driving on the Karakoram Highway. Satellite phones, first aid and oxygen on treks. Daily road and weather checks.' },
    { icon: '🧭', t: 'Honest planning', d: 'We tell you plainly about flight cancellations and landslides. Every trip has buffer time.' },
    { icon: '🌱', t: 'Money stays local', d: 'Family guesthouses, village homestays, women’s cooperatives. We carry out all our rubbish.' },
  ],

  /* ---------------- SEASONS ---------------- */
  seasons: [
    { icon: '🌸', name: 'Spring blossom', months: 'Late Mar – Apr', d: 'Cherry and apricot blossom moves up the valleys. Fresh snow still on the peaks. Flights can be delayed by weather.' },
    { icon: '☀️', name: 'Summer & treks', months: 'Jun – Sep', d: 'Every road and trail is open. Deosai wildflowers, Fairy Meadows, Rush Lake and the K2 trek.' },
    { icon: '🍂', name: 'Golden autumn', months: 'Mid Oct – mid Nov', d: 'Hunza’s poplars turn gold and red. Clear skies and the best light of the year for photos.' },
    { icon: '❄️', name: 'Quiet winter', months: 'Dec – Feb', d: 'Snowy villages, frozen lakes and almost no tourists. Cold, peaceful and beautiful.' },
  ],

  /* ---------------- PRACTICAL INFO ---------------- */
  info: [
    { icon: '✈️', t: 'Getting here', d: 'Fly Islamabad → Gilgit or Skardu (about 1 hour). Flights need clear weather, so we always plan a buffer day and a road backup.' },
    { icon: '🛂', t: 'Visa & permits', d: 'Most visitors need a Pakistan e-visa. Most tours need no special permit. For K2 and other restricted treks, we arrange your permit.' },
    { icon: '⛰', t: 'Altitude', d: 'Hunza and Skardu sit at about 2,000–2,500 m. We go up slowly. Drink plenty of water and tell your guide if you feel unwell.' },
    { icon: '👕', t: 'What to wear', d: 'Loose clothes that cover shoulders and knees, warm layers for evenings, a sun hat and good walking shoes.' },
    { icon: '💵', t: 'Money', d: 'Bring clean USD or EUR notes. ATMs work in Gilgit, Hunza and Skardu but can run out. Most places take cash only.' },
    { icon: '📶', t: 'Phone & internet', d: '4G in the main towns. No signal on treks or in Deosai. Our guides carry a satellite phone.' },
  ],

  /* ---------------- FAQ ---------------- */
  faq: [
    { q: 'Is Gilgit-Baltistan safe for tourists?', a: 'Yes. The main valleys (Hunza, Nagar, Skardu, Shigar, Khaplu) are peaceful and very welcoming. The real risks are roads, weather and altitude, and we plan carefully around all three. Please also check your own government’s travel advice.' },
    { q: 'Do I need a special permit?', a: 'Not for most tours. You need a Pakistan visa, and your guide registers your passport at police checkposts. Treks in restricted zones such as K2 and Concordia need a trekking permit, which we arrange. Book 2–3 months ahead.' },
    { q: 'What if my flight to Gilgit or Skardu is cancelled?', a: 'This happens often, because these flights need clear weather. Every trip has a buffer day, and we can switch to the road. Extra hotel nights or road transfers are charged at cost.' },
    { q: 'When is the best time to go?', a: 'April to October for most trips. Late March to mid-April for blossom, June to September for treks and Deosai, and mid-October to mid-November for autumn colours. Winter is quiet, cold and lovely.' },
    { q: 'How fit do I need to be?', a: 'Easy trips: you can walk for an hour or two. Moderate: 4–6 hours of hill walking. Hard treks: you train for a few months and can walk 6–8 hours, several days in a row.' },
    { q: 'Do I need experience for the nature volunteer trips?', a: 'No. If you can walk, look and write things down, you can help. We train you on the first day. Each trip has a fitness level, and there is always an easier task if you need one.' },
    { q: 'Will I see a snow leopard?', a: 'Probably not with your own eyes, because they are very shy. But the cameras you help set may photograph one, and you will almost certainly see ibex, marmots and eagles.' },
    { q: 'Where does my money go on a volunteer trip?', a: 'It pays for your food, beds, transport, guides and permits. A fixed share goes straight to the nature work and the local community. After each season we publish how it was spent.' },
    { q: 'Can women travel with you?', a: 'Of course. Wear loose clothes that cover arms and legs. A headscarf is only needed in mosques and is appreciated in conservative villages.' },
    { q: 'What about food and diets?', a: 'We use trusted hotels and our own trek cooks. Vegetarian, vegan and gluten-free are possible if you tell us early. Drink only boiled, filtered or bottled water.' },
  ],

  /* ---------------- GALLERY (your own trip photos) ---------------- */
  gallery: [
    { img: 'k2-face', cap: 'K2, 8,611 m' },
    { img: 'team-k2-selfie', cap: 'At K2 Base Camp' },
    { img: 'trango-towers', cap: 'Trango Towers' },
    { img: 'tent-view-k2', cap: 'Morning view from the tent' },
    { img: 'camp-lunch', cap: 'Lunch on the Baltoro' },
    { img: 'k2-clouds', cap: 'K2 in the clouds' },
    { img: 'trek-group', cap: 'The team' },
    { img: 'sunrise-peaks', cap: 'First light on the peaks' },
    { img: 'flag-camp', cap: 'Base camp' },
    { img: 'glacier-trekker', cap: 'On the glacier' },
    { img: 'tent-selfie', cap: 'Camp life' },
    { img: 'k2-basecamp-flags', cap: 'We made it!' },
  ],
};
