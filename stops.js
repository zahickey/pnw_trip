// Shared stops data — single source of truth for the map (index.html) and budget (budget.html).
// Edit stops here: name, lat/lng, type, dates, nights, from/to drive legs, activities.
const stops = [
  {
    name:"San Diego, CA", lat:32.7157, lng:-117.1611, type:"city", wiki:"San_Diego",
    dates:"Jul 22", nights:0,
    from:null, to:"191 mi / ~4 hr",
    activities:["Trip start — final gear check & packing", "Load the truck camper and hit the road"]
  },
  {
    name:"Joshua Tree National Park", lat:33.8734, lng:-115.9010, type:"park", wiki:"Joshua_Tree_National_Park",
    dates:"Jul 22–23", nights:2,
    from:"191 mi / ~4 hr", to:"409 mi / ~8.8 hr",
    activities:[
      "Beginner top-rope day at Trashcan Rock — Loose Lady (5.6) and Double Cross (5.7), both walk-up anchors, great for dialing in belay & rappel basics",
      "Hidden Valley Nature Trail (1 mi loop) to warm up and scope the boulders",
      "Sunset hike up Ryan Mountain (3 mi RT) — the best panoramic view in the park"
    ]
  },
  {
    name:"Yosemite (Tuolumne Meadows)", lat:37.8731, lng:-119.3591, type:"park", wiki:"Tuolumne_Meadows",
    dates:"Jul 24–27", nights:4,
    from:"409 mi / ~8.8 hr", to:"126 mi / ~3.5 hr",
    activities:[
      "Day 1: top-rope fundamentals at Puppy Dome — low-angle granite apron, easy walk-off, ideal first day on real rock",
      "Day 2: first multi-pitch — Daff Dome's Bunny Slopes (5.6, 4 pitches), a classic low-commitment step up",
      "Day 3: Cathedral Peak's SW Face (5.6, 5 pitches) with the experienced partner leading, or the Cathedral Lakes hike (7 mi RT) as a rest-day alternative",
      "Day 4: extra rest day — swim at Tenaya Lake or an easy walk, no agenda",
      "Dog Lake hike from the Lembert Dome trailhead (2.8 mi RT) — easy alpine lake, great evening walk"
    ]
  },
  {
    name:"Arnold, CA", lat:38.2494, lng:-120.3313, type:"park", wiki:"Arnold,_California",
    dates:"Jul 28", nights:1,
    from:"126 mi / ~3.5 hr", to:"92 mi / ~2.2 hr",
    activities:["Calaveras Big Trees State Park — walk among giant sequoias on the North Grove Trail (1.5 mi loop, easy)", "Ebbetts Pass scenic drive", "Real showers, real groceries, slow down after the Yosemite push"]
  },
  {
    name:"South Lake Tahoe", lat:38.9399, lng:-119.9772, type:"city", wiki:"South_Lake_Tahoe,_California",
    dates:"Jul 29", nights:1,
    from:"92 mi / ~2.2 hr", to:"44 mi / ~1.2 hr",
    activities:["Emerald Bay hike down to Vikingsholm (2 mi RT) — one of the best short hikes at the lake", "Eagle Falls short hike", "Swim in the lake"]
  },
  {
    name:"Truckee, CA", lat:39.3280, lng:-120.1833, type:"city", wiki:"Truckee,_California",
    dates:"Jul 30–31", nights:2,
    from:"44 mi / ~1.2 hr", to:"32 mi / ~0.7 hr",
    activities:["Historic downtown Truckee — shops, breweries, easy walking", "Donner Lake for a swim or paddle", "Donner Memorial State Park — history + an easy nature trail", "Second day: no agenda, a genuine rest stop before the long Reno-to-redwoods push"]
  },
  {
    name:"Reno, NV", lat:39.5299, lng:-119.8143, type:"transit", wiki:"Reno,_Nevada",
    dates:"Aug 1 (morning)", nights:0,
    from:"32 mi / ~0.7 hr", to:"408 mi / ~8.6 hr",
    activities:["Pick up package", "Quick coffee & resupply stop"]
  },
  {
    name:"Jedediah Smith Redwoods SP", lat:41.7825, lng:-124.0958, type:"park", wiki:"Jedediah_Smith_Redwoods_State_Park",
    dates:"Aug 1", nights:1,
    from:"408 mi / ~8.6 hr", to:"170 mi / ~4.3 hr",
    activities:["Stout Grove — flat, easy loop through massive old-growth redwoods, one of the most photographed groves on the coast", "Simpson-Reed Grove for a quieter alternative", "Smith River scenic drive along Hwy 199 on the way in", "Long day getting here — a real overnight to recover before Crater Lake"]
  },
  {
    name:"Crater Lake National Park", lat:42.9295, lng:-122.1279, type:"park", wiki:"Crater_Lake_National_Park",
    dates:"Aug 2", nights:1,
    from:"170 mi / ~4.3 hr", to:"105 mi / ~2.5 hr",
    activities:["Rim Drive scenic loop", "Cleetwood Cove Trail — the only route down to the water (if open)", "Garfield Peak Trail (3.4 mi RT) for the best rim panorama", "Sunset at the rim"]
  },
  {
    name:"Bend, OR (Smith Rock)", lat:44.0582, lng:-121.3153, type:"climb", wiki:"Smith_Rock_State_Park",
    dates:"Aug 3–4", nights:2,
    from:"105 mi / ~2.5 hr", to:"176 mi / ~3.9 hr",
    activities:["Sport climbing at Smith Rock", "Misery Ridge loop trail (3.7 mi) — the iconic view of the Crooked River gorge", "River Trail for a flatter alternative", "Second day: more routes at Smith Rock, or float the Deschutes River"]
  },
  {
    name:"Portland, OR", lat:45.5152, lng:-122.6784, type:"city", wiki:"Portland,_Oregon",
    dates:"Aug 5", nights:1,
    from:"176 mi / ~3.9 hr", to:"174 mi / ~3.5 hr",
    activities:["Silver Falls State Park — Trail of Ten Falls (7.2–7.8 mi loop, walk behind 4 waterfalls), ~1 hr south via Salem; $5 day-use fee, arrive early in summer", "Food carts", "Powell's Books", "Waterfront walk"]
  },
  {
    name:"Seattle, WA", lat:47.6061, lng:-122.3328, type:"city", wiki:"Seattle",
    dates:"Aug 6", nights:1,
    from:"174 mi / ~3.5 hr", to:"87 mi / ~2.3 hr",
    activities:["Pike Place Market", "Kerry Park skyline view", "Waterfront"]
  },
  {
    name:"Mt. Rainier National Park", lat:46.8671, lng:-121.6999, type:"park", wiki:"Mount_Rainier_National_Park",
    dates:"Aug 7–9", nights:3,
    from:"87 mi / ~2.3 hr", to:"200 mi / ~5.4 hr",
    activities:["Days 1–2 at Paradise (Cougar Rock camp): Skyline Trail loop (5.5 mi), Myrtle Falls, Reflection Lakes", "Tipsoo Lake at sunrise or sunset on the way between sides", "Day 3 at Sunrise (relocate to Ohanapecosh camp): Mount Fremont Lookout, Naches Peak Loop"]
  },
  {
    name:"Olympic National Park", lat:47.8021, lng:-123.6044, type:"park", wiki:"Olympic_National_Park",
    dates:"Aug 10–11", nights:2,
    from:"200 mi / ~5.4 hr", to:"180 mi / ~5.6 hr",
    activities:["Day 1: Hurricane Ridge + Hurricane Hill Trail (3.2 mi RT), panoramic alpine views", "Day 2: pick either the Hoh Rainforest loop + Sol Duc Falls, or the coast — Lake Crescent + Devil's Punchbowl, then Ruby/Rialto Beach"]
  },
  {
    name:"North Cascades National Park", lat:48.7718, lng:-121.2985, type:"park", wiki:"North_Cascades_National_Park",
    dates:"Aug 12–14", nights:3,
    from:"180 mi / ~5.6 hr", to:"174 mi / ~4.3 hr",
    activities:["Day 1: Maple Pass Loop (7.2 mi), one of the most scenic day hikes in Washington", "Day 2: Cascade Pass Trail (7.4 mi RT), extend to Sahale Glacier Camp for the bigger day", "Day 3: rest day — Diablo Lake overlook, no agenda"]
  },
  {
    name:"Squamish, BC", lat:49.7016, lng:-123.1558, type:"climb", wiki:"Stawamus_Chief",
    dates:"Aug 15–16", nights:2,
    from:"174 mi / ~4.3 hr", to:"284 mi / ~7 hr",
    activities:["Trad multi-pitch on the Stawamus Chief", "Hike to the top of the Chief (all three summits) — huge views over Howe Sound", "Sea to Sky Gondola or Shannon Falls short walk"]
  },
  {
    name:"Williams Lake, BC", lat:52.1417, lng:-122.1417, type:"transit", wiki:"Williams_Lake,_British_Columbia",
    dates:"Aug 17", nights:1,
    from:"284 mi / ~7 hr", to:"149 mi / ~3.2 hr",
    activities:["Rest & resupply — a genuine break in the long west-side BC push, this stretch has few towns", "Scout Island Nature Centre, an easy walk if there's energy left"]
  },
  {
    name:"Prince George, BC", lat:53.9171, lng:-122.7497, type:"transit", wiki:"Prince_George,_British_Columbia",
    dates:"Aug 18", nights:1,
    from:"149 mi / ~3.2 hr", to:"231 mi / ~5.1 hr",
    activities:["Rest stop on the Yellowhead Highway", "Cottonwood Island Nature Park walk"]
  },
  {
    name:"Smithers, BC", lat:54.7822, lng:-127.1687, type:"transit", wiki:"Smithers,_British_Columbia",
    dates:"Aug 19", nights:1,
    from:"231 mi / ~5.1 hr", to:"207 mi / ~4.8 hr",
    activities:["Rest stop", "Small mountain town, good coffee", "Twin Falls or Glacier Gulch hike if there's energy for it"]
  },
  {
    name:"Hyder, AK", lat:55.9166, lng:-130.0201, type:"park", wiki:"Salmon_Glacier",
    dates:"Aug 20–21", nights:2,
    from:"207 mi / ~4.8 hr", to:"207 mi / ~4.8 hr",
    activities:["Drive to Salmon Glacier — largest road-accessible glacier in the world", "Fish Creek: watch grizzlies fishing for salmon", "Touch Alaska with zero ferry required", "Stewart, BC across the border for supplies", "Turnaround point of the loop — the drive south starts here"]
  },
  {
    name:"Smithers, BC (southbound)", lat:54.7822, lng:-127.1687, type:"transit", wiki:"Smithers,_British_Columbia",
    dates:"Aug 22", nights:1,
    from:"207 mi / ~4.8 hr", to:"231 mi / ~5.1 hr",
    activities:["Quick overnight on the way back down the Cassiar/Yellowhead corridor — no alternate road, so this one's a repeat"]
  },
  {
    name:"Prince George, BC (southbound)", lat:53.9171, lng:-122.7497, type:"transit", wiki:"Prince_George,_British_Columbia",
    dates:"Aug 23", nights:1,
    from:"231 mi / ~5.1 hr", to:"243 mi / ~5.4 hr",
    activities:["Quick overnight, same reasoning — just a waypoint this time, not a stop to linger at"]
  },
  {
    name:"Jasper National Park", lat:52.8734, lng:-117.9543, type:"park", wiki:"Jasper_National_Park",
    dates:"Aug 24", nights:1,
    from:"243 mi / ~5.4 hr", to:"157 mi / ~4.7 hr",
    activities:["Icefields Parkway stops — Peyto Lake and Bow Lake viewpoints", "Athabasca Glacier", "Maligne Canyon"]
  },
  {
    name:"Banff National Park", lat:51.4968, lng:-115.9281, type:"park", wiki:"Banff_National_Park",
    dates:"Aug 25", nights:1,
    from:"157 mi / ~4.7 hr", to:"332 mi / ~8.1 hr",
    activities:["Lake Louise lakeshore walk + Plain of Six Glaciers teahouse hike", "Moraine Lake Rockpile viewpoint", "Johnston Canyon to the Ink Pots"]
  },
  {
    name:"Coeur d'Alene, ID", lat:47.6777, lng:-116.7805, type:"city", wiki:"Coeur_d'Alene,_Idaho",
    dates:"Aug 26", nights:1,
    from:"332 mi / ~8.1 hr", to:"379 mi / ~8.3 hr",
    activities:["Lake Coeur d'Alene waterfront walk", "Tubbs Hill loop trail (2.5 mi) if there's evening energy", "Long driving day behind and ahead — a real overnight break, not a sightseeing stop"]
  },
  {
    name:"Boise, ID", lat:43.6150, lng:-116.2023, type:"city", wiki:"Boise,_Idaho",
    dates:"Aug 27", nights:1,
    from:"379 mi / ~8.3 hr", to:"257 mi / ~4.9 hr",
    activities:["Boise River Greenbelt walk", "Rest & resupply — real city services", "Table Rock viewpoint if there's time"]
  },
  {
    name:"Winnemucca, NV", lat:40.9730, lng:-117.7357, type:"transit", wiki:"Winnemucca,_Nevada",
    dates:"Aug 28", nights:1,
    from:"257 mi / ~4.9 hr", to:"208 mi / ~4 hr",
    activities:["Overnight break in the Nevada high desert — pure logistics stop", "Humboldt River walk if there's energy"]
  },
  {
    name:"South Lake Tahoe (southbound)", lat:38.9399, lng:-119.9772, type:"city", wiki:"South_Lake_Tahoe,_California",
    dates:"Aug 29", nights:1,
    from:"208 mi / ~4 hr", to:"188 mi / ~3.9 hr",
    activities:["Second pass through, heading the other way this time — a familiar, easy last stop before the city", "Swim or a quiet walk if there's energy left"]
  },
  {
    name:"San Francisco, CA", lat:37.7749, lng:-122.4194, type:"city", wiki:"San_Francisco",
    dates:"Aug 30", nights:0,
    from:"188 mi / ~3.9 hr", to:null,
    activities:["Golden Gate Bridge", "Trip end — the loop closes here", "Arrange the way home / return logistics for the camper"]
  }
];
