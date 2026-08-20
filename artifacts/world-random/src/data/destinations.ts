import { destinationImages } from './image-map';

export type DestinationType = 'Familiar' | 'Unexpected' | 'Hidden';

export type Destination = {
  id: string;
  city: string;
  country: string;
  flag: string;
  region: string;
  type: DestinationType;
  image: string;
  tagline: string;
  fact: string;
  reasons: string[];
};

// Test phase: an image is present only when this exact destination ID has an
// explicit entry in image-map.ts. There is intentionally no fallback pool,
// query URL, random selection, or country-level substitution.
export const imageFor = (id: string, city: string, country: string) => {
  const reference = destinationImages[id];
  if (!reference || reference.city !== city || reference.country !== country) {
    return '';
  }
  return reference.image;
};

const d = (
  id: string,
  city: string,
  country: string,
  flag: string,
  region: string,
  type: DestinationType,
  tagline: string,
  fact: string,
  reasons: string[],
): Destination => ({
  id,
  city,
  country,
  flag,
  region,
  type,
  image: imageFor(id, city, country),
  tagline,
  fact,
  reasons,
});

export const destinations: Destination[] = [
  d('reykjavik', 'Reykjavík', 'Iceland', '🇮🇸', 'Europe', 'Familiar', 'A colorful capital shaped by fire and ice.', 'Reykjavík is heated primarily with geothermal energy.', ['Geothermal pools', 'Northern lights', 'Volcanic landscapes']),
  d('kyoto', 'Kyoto', 'Japan', '🇯🇵', 'Asia', 'Familiar', 'A thousand years in the hush.', 'Kyoto served as Japan’s imperial capital for more than a millennium.', ['Temple gardens', 'Tea houses', 'Autumn maples']),
  d('lisbon', 'Lisbon', 'Portugal', '🇵🇹', 'Europe', 'Familiar', 'Sun-washed at the edge of the map.', 'Lisbon is famously built across seven hills.', ['Miradouros', 'Pastéis de nata', 'Yellow trams']),
  d('matera', 'Matera', 'Italy', '🇮🇹', 'Europe', 'Unexpected', 'A city carved into the evening.', 'Matera’s cave dwellings were inhabited continuously for thousands of years.', ['Cave hotels', 'Rock churches', 'Ancient ravines']),
  d('tbilisi', 'Tbilisi', 'Georgia', '🇬🇪', 'Europe', 'Unexpected', 'Warm balconies, wild edges.', 'Tbilisi’s name refers to the warm sulphur springs beneath the city.', ['Sulphur baths', 'Georgian wine', 'Hillside fortresses']),
  d('ljubljana', 'Ljubljana', 'Slovenia', '🇸🇮', 'Europe', 'Unexpected', 'A small capital with a green heartbeat.', 'The Ljubljanica riverfront is largely pedestrianized in the city center.', ['Riverside cafés', 'Castle views', 'Alpine day trips']),
  d('kotor', 'Kotor', 'Montenegro', '🇲🇪', 'Europe', 'Unexpected', 'A stone town tucked inside the mountains.', 'The Bay of Kotor is one of the deepest natural inlets in the Adriatic.', ['Fortress climb', 'Medieval lanes', 'Adriatic coves']),
  d('bergen', 'Bergen', 'Norway', '🇳🇴', 'Europe', 'Familiar', 'Rain, timber, and the long way north.', 'Bergen is surrounded by seven mountains.', ['Fjord access', 'Harbor history', 'Mountain funicular']),
  d('bologna', 'Bologna', 'Italy', '🇮🇹', 'Europe', 'Familiar', 'Red brick, long lunches, endless arcades.', 'Bologna is home to the world’s oldest continuously operating university.', ['Porticoes', 'Fresh pasta', 'Medieval towers']),
  d('sarajevo', 'Sarajevo', 'Bosnia and Herzegovina', '🇧🇦', 'Europe', 'Unexpected', 'Where cultures meet at the foot of the hills.', 'Sarajevo’s historic center reflects Ottoman and Austro-Hungarian influences.', ['Baščaršija', 'Mountain views', 'Layered history']),
  d('valletta', 'Valletta', 'Malta', '🇲🇹', 'Europe', 'Familiar', 'Sunlight held in limestone.', 'Valletta was built by the Knights of St. John in the sixteenth century.', ['Harbor views', 'Baroque streets', 'Swimming coves']),
  d('porto', 'Porto', 'Portugal', '🇵🇹', 'Europe', 'Familiar', 'Granite, river light, and a glass in hand.', 'Port wine takes its name from the city of Porto.', ['Douro views', 'Tilework', 'Port cellars']),
  d('tallinn', 'Tallinn', 'Estonia', '🇪🇪', 'Europe', 'Familiar', 'A medieval silhouette with a digital soul.', 'Tallinn’s Old Town is one of Europe’s best-preserved medieval centers.', ['City walls', 'Baltic air', 'Creative cafés']),
  d('gdansk', 'Gdańsk', 'Poland', '🇵🇱', 'Europe', 'Unexpected', 'Amber light on the Baltic.', 'Gdańsk is historically associated with Baltic amber trading.', ['Waterfront cranes', 'Amber workshops', 'Hanseatic streets']),
  d('riga', 'Riga', 'Latvia', '🇱🇻', 'Europe', 'Unexpected', 'Art Nouveau under northern skies.', 'Riga has one of Europe’s largest concentrations of Art Nouveau buildings.', ['Architecture walks', 'Central Market', 'River evenings']),
  d('cadiz', 'Cádiz', 'Spain', '🇪🇸', 'Europe', 'Hidden', 'An ancient city with the ocean on every side.', 'Cádiz is considered one of Europe’s oldest continuously inhabited cities.', ['Atlantic sunsets', 'Seafood', 'Narrow old-town streets']),
  d('piran', 'Piran', 'Slovenia', '🇸🇮', 'Europe', 'Hidden', 'Venetian color at the end of a peninsula.', 'Piran’s historic center preserves strong Venetian architectural influence.', ['Adriatic swims', 'Salt pans', 'Bell-tower views']),
  d('sibiu', 'Sibiu', 'Romania', '🇷🇴', 'Europe', 'Unexpected', 'A Transylvanian town that watches back.', 'Sibiu’s historic houses are known for roof windows resembling eyes.', ['Saxon squares', 'Mountain roads', 'Painted houses']),
  d('mostar', 'Mostar', 'Bosnia and Herzegovina', '🇧🇦', 'Europe', 'Familiar', 'A bridge between stone and turquoise water.', 'Stari Most reopened in 2004 after its reconstruction.', ['Bridge views', 'River canyon', 'Ottoman lanes']),
  d('nafplio', 'Nafplio', 'Greece', '🇬🇷', 'Europe', 'Hidden', 'Greece before the islands begin.', 'Nafplio was the first capital of the modern Greek state.', ['Fortress steps', 'Seafront walks', 'Peloponnese beaches']),
  d('utrecht', 'Utrecht', 'Netherlands', '🇳🇱', 'Europe', 'Unexpected', 'A quieter rhythm below the church tower.', 'Utrecht’s canals have distinctive lower-level wharves and terraces.', ['Canal cafés', 'Bicycle streets', 'Medieval towers']),
  d('cork', 'Cork', 'Ireland', '🇮🇪', 'Europe', 'Unexpected', 'A city folded around the water.', 'Cork’s center sits on an island between channels of the River Lee.', ['Food markets', 'Harbor villages', 'Live music']),
  d('plovdiv', 'Plovdiv', 'Bulgaria', '🇧🇬', 'Europe', 'Hidden', 'Seven hills, several centuries, one slow afternoon.', 'Plovdiv is one of Europe’s oldest continuously inhabited cities.', ['Roman theater', 'Creative district', 'Rhodope day trips']),
  d('lviv', 'Lviv', 'Ukraine', '🇺🇦', 'Europe', 'Unexpected', 'Coffee, cobblestones, and layered time.', 'Lviv’s historic center contains several Central European architectural traditions.', ['Market square', 'Coffee culture', 'Courtyard discoveries']),
  d('tromso', 'Tromsø', 'Norway', '🇳🇴', 'Europe', 'Unexpected', 'A city beneath the northern lights.', 'Tromsø lies well north of the Arctic Circle.', ['Aurora viewing', 'Arctic hikes', 'Midnight sun']),
  d('luang-prabang', 'Luang Prabang', 'Laos', '🇱🇦', 'Asia', 'Unexpected', 'Slow mornings by the Mekong.', 'Luang Prabang is a UNESCO World Heritage city with more than thirty temples.', ['Temple roofs', 'River sunsets', 'Kuang Si Falls']),
  d('istanbul', 'Istanbul', 'Türkiye', '🇹🇷', 'Asia', 'Familiar', 'One foot in each world.', 'Istanbul spans both Europe and Asia.', ['Bosphorus ferries', 'Grand Bazaar', 'Rooftop views']),
  d('hoi-an', 'Hoi An', 'Vietnam', '🇻🇳', 'Asia', 'Familiar', 'Lantern light on an old river town.', 'Hoi An was a major trading port between the fifteenth and nineteenth centuries.', ['Lantern evenings', 'Tailor shops', 'Nearby beaches']),
  d('bishkek', 'Bishkek', 'Kyrgyzstan', '🇰🇬', 'Asia', 'Hidden', 'A leafy gateway to the high mountains.', 'Bishkek sits close to the Tian Shan range.', ['Mountain day trips', 'Soviet boulevards', 'Local bazaars']),
  d('udaipur', 'Udaipur', 'India', '🇮🇳', 'Asia', 'Familiar', 'Marble palaces floating in desert light.', 'Udaipur was founded in 1559 by Maharana Udai Singh II.', ['Lake boats', 'Palace courtyards', 'Monsoon Palace']),
  d('jaipur', 'Jaipur', 'India', '🇮🇳', 'Asia', 'Familiar', 'Rose-colored walls, bright mornings.', 'Jaipur was planned using principles from ancient Indian architectural traditions.', ['Forts', 'Block printing', 'Bazaar colors']),
  d('kanazawa', 'Kanazawa', 'Japan', '🇯🇵', 'Asia', 'Unexpected', 'Gold leaf, rain, and garden silence.', 'Kanazawa is one of Japan’s historic centers for gold-leaf production.', ['Garden paths', 'Samurai district', 'Contemporary art']),
  d('sapporo', 'Sapporo', 'Japan', '🇯🇵', 'Asia', 'Familiar', 'Wide streets beneath a northern winter.', 'Sapporo hosted the 1972 Winter Olympics.', ['Winter festival', 'Hokkaido food', 'Mountain escapes']),
  d('taipei', 'Taipei', 'Taiwan', '🇹🇼', 'Asia', 'Familiar', 'Night markets beneath a mountain rim.', 'Taipei 101 was the world’s tallest building from 2004 to 2010.', ['Night markets', 'Tea mountains', 'Hot springs']),
  d('george-town', 'George Town', 'Malaysia', '🇲🇾', 'Asia', 'Familiar', 'Where every wall carries a memory.', 'George Town is part of a UNESCO World Heritage site with Malacca.', ['Street food', 'Shophouse architecture', 'Island sunsets']),
  d('yogyakarta', 'Yogyakarta', 'Indonesia', '🇮🇩', 'Asia', 'Unexpected', 'A city of shadow puppets and volcano light.', 'Yogyakarta remains a major center of Javanese arts and culture.', ['Batik workshops', 'Palace traditions', 'Temple excursions']),
  d('kochi', 'Kochi', 'India', '🇮🇳', 'Asia', 'Unexpected', 'Monsoon air and the slow geometry of nets.', 'Fort Kochi reflects Portuguese, Dutch, and British influence.', ['Harbor walks', 'Kerala cuisine', 'Backwater trips']),
  d('almaty', 'Almaty', 'Kazakhstan', '🇰🇿', 'Asia', 'Unexpected', 'Apples, mountains, and a very long horizon.', 'Almaty’s name is connected to the Kazakh word for apple.', ['Mountain lakes', 'Green avenues', 'Modernist architecture']),
  d('samarkand', 'Samarkand', 'Uzbekistan', '🇺🇿', 'Asia', 'Familiar', 'Blue domes at the center of the old roads.', 'Samarkand was a major city on the historic Silk Road.', ['Registan at dusk', 'Tilework', 'Silk Road history']),
  d('pokhara', 'Pokhara', 'Nepal', '🇳🇵', 'Asia', 'Familiar', 'Still water beneath the Himalaya.', 'Pokhara is a gateway to the Annapurna trekking region.', ['Himalayan views', 'Lakeside mornings', 'Mountain trails']),
  d('mandalay', 'Mandalay', 'Myanmar', '🇲🇲', 'Asia', 'Unexpected', 'Teak shadows stretching into the morning.', 'Mandalay was the last royal capital of Burma.', ['Monastery life', 'Irrawaddy sunsets', 'Mandalay Hill']),
  d('vientiane', 'Vientiane', 'Laos', '🇱🇦', 'Asia', 'Hidden', 'A capital that moves at river speed.', 'Pha That Luang is Laos’s most important national religious monument.', ['Mekong evenings', 'Buddhist architecture', 'Market snacks']),
  d('kashgar', 'Kashgar', 'China', '🇨🇳', 'Asia', 'Hidden', 'Where the old roads still feel close.', 'Kashgar was an important trading center on routes connecting Central Asia and China.', ['Sunday market', 'Uyghur cuisine', 'Desert-edge landscapes']),
  d('matsuyama', 'Matsuyama', 'Japan', '🇯🇵', 'Asia', 'Hidden', 'Hot-spring evenings beneath a castle hill.', 'Dōgo Onsen is one of Japan’s oldest hot-spring resorts.', ['Onsen bathing', 'Castle views', 'Inland Sea islands']),
  d('galle', 'Galle', 'Sri Lanka', '🇱🇰', 'Asia', 'Familiar', 'A fort city facing the monsoon.', 'Galle Fort was first built by the Portuguese and expanded by the Dutch.', ['Rampart sunsets', 'Colonial lanes', 'Southern beaches']),
  d('baku', 'Baku', 'Azerbaijan', '🇦🇿', 'Asia', 'Unexpected', 'Ancient stone beneath a modern flame.', 'Baku sits on the Caspian Sea and is one of the world’s lowest-lying capitals.', ['Caspian promenade', 'Old City', 'Mud volcano landscapes']),
  d('tashkent', 'Tashkent', 'Uzbekistan', '🇺🇿', 'Asia', 'Unexpected', 'A green capital between old roads and new rhythms.', 'Tashkent is the largest city in Central Asia.', ['Metro architecture', 'Chorsu Bazaar', 'Silk Road history']),
  d('mexico-city', 'Mexico City', 'Mexico', '🇲🇽', 'North America', 'Familiar', 'Ancient ground, electric present.', 'Mexico City was built on the site of the Aztec capital Tenochtitlan.', ['Museums', 'Street food', 'Neighborhood wandering']),
  d('new-orleans', 'New Orleans', 'United States', '🇺🇸', 'North America', 'Familiar', 'Brass, balconies, and a city that stays awake.', 'New Orleans is widely recognized as a birthplace of jazz.', ['Live music', 'Creole food', 'Garden District']),
  d('vancouver', 'Vancouver', 'Canada', '🇨🇦', 'North America', 'Familiar', 'Glass towers at the edge of the wild.', 'Vancouver sits between the Pacific Ocean and the Coast Mountains.', ['Seawall rides', 'Mountain views', 'Forest trails']),
  d('oaxaca', 'Oaxaca', 'Mexico', '🇲🇽', 'North America', 'Unexpected', 'Smoke, marigold, and mountain air.', 'Oaxaca is a major center of Zapotec and Mixtec cultural heritage.', ['Mole', 'Artisan villages', 'Monte Albán']),
  d('quebec-city', 'Québec City', 'Canada', '🇨🇦', 'North America', 'Familiar', 'A stone city above the winter river.', 'Old Québec is the only fortified city north of Mexico in North America.', ['Old walls', 'Winter streets', 'French cuisine']),
  d('guadalajara', 'Guadalajara', 'Mexico', '🇲🇽', 'North America', 'Unexpected', 'Mariachi after sunset.', 'Guadalajara is closely associated with mariachi music and tequila culture.', ['Mariachi plazas', 'Modern galleries', 'Jalisco food']),
  d('antigua-guatemala', 'Antigua Guatemala', 'Guatemala', '🇬🇹', 'North America', 'Familiar', 'Ruins, volcanoes, and bright colonial walls.', 'Antigua was the capital of the Captaincy General of Guatemala until 1773.', ['Volcano hikes', 'Courtyards', 'Language schools']),
  d('san-cristobal', 'San Cristóbal de las Casas', 'Mexico', '🇲🇽', 'North America', 'Unexpected', 'Highland light and woven color.', 'San Cristóbal sits in the Chiapas Highlands above 2,000 meters.', ['Textile markets', 'Highland villages', 'Café culture']),
  d('havana', 'Havana', 'Cuba', '🇨🇺', 'North America', 'Familiar', 'Salt air, faded color, living rhythm.', 'Old Havana is a UNESCO World Heritage site.', ['Malecón walks', 'Live music', 'Historic plazas']),
  d('belize-city', 'Belize City', 'Belize', '🇧🇿', 'North America', 'Unexpected', 'The Caribbean arrives by water.', 'Belize City was the capital of British Honduras until 1970.', ['Barrier reef access', 'Creole food', 'River excursions']),
  d('kingston', 'Kingston', 'Jamaica', '🇯🇲', 'North America', 'Unexpected', 'Bass lines beneath the Blue Mountains.', 'Kingston is home to the Bob Marley Museum.', ['Music history', 'Mountain coffee', 'Harbor sunsets']),
  d('st-johns', 'St. John’s', 'Antigua and Barbuda', '🇦🇬', 'North America', 'Hidden', 'Bright houses at the edge of the Caribbean.', 'St. John’s is the capital and commercial center of Antigua and Barbuda.', ['Island beaches', 'Harbor markets', 'Historic forts']),
  d('whitehorse', 'Whitehorse', 'Canada', '🇨🇦', 'North America', 'Hidden', 'A small city under a very large sky.', 'Whitehorse lies along the Yukon River.', ['Aurora viewing', 'Yukon River', 'Gold Rush history']),
  d('charleston', 'Charleston', 'United States', '🇺🇸', 'North America', 'Familiar', 'Warm porches facing the tidal light.', 'Charleston was founded in 1670 and is one of the oldest cities in the United States.', ['Historic houses', 'Lowcountry food', 'Barrier islands']),
  d('santa-fe', 'Santa Fe', 'United States', '🇺🇸', 'North America', 'Unexpected', 'Adobe light in the high desert.', 'Santa Fe is the oldest state capital in the United States.', ['Indigenous art', 'Canyon roads', 'Desert sunsets']),
  d('roseau', 'Roseau', 'Dominica', '🇩🇲', 'North America', 'Hidden', 'Rainforest rising directly from the sea.', 'Dominica is known for its volcanic terrain and rainforest.', ['Hot springs', 'Waterfalls', 'Volcanic trails']),
  d('cusco', 'Cusco', 'Peru', '🇵🇪', 'South America', 'Familiar', 'Where stone remembers everything.', 'Cusco was the historic capital of the Inca Empire.', ['Inca masonry', 'Mountain trails', 'Sacred Valley']),
  d('cartagena', 'Cartagena', 'Colombia', '🇨🇴', 'South America', 'Familiar', 'Color with a saltwater pulse.', 'Cartagena’s historic center is protected by extensive colonial fortifications.', ['City walls', 'Caribbean food', 'Island day trips']),
  d('valparaiso', 'Valparaíso', 'Chile', '🇨🇱', 'South America', 'Familiar', 'A harbor city painted uphill.', 'Valparaíso’s historic quarter is a UNESCO World Heritage site.', ['Street art', 'Funiculars', 'Pacific views']),
  d('salta', 'Salta', 'Argentina', '🇦🇷', 'South America', 'Unexpected', 'High-country color at the end of the road.', 'Salta is a gateway to the high valleys of northwestern Argentina.', ['Andean landscapes', 'Empanadas', 'Colonial plazas']),
  d('sucre', 'Sucre', 'Bolivia', '🇧🇴', 'South America', 'Unexpected', 'White walls beneath the highland sun.', 'Sucre is Bolivia’s constitutional capital.', ['Whitewashed streets', 'Dinosaur footprints', 'Highland cuisine']),
  d('arequipa', 'Arequipa', 'Peru', '🇵🇪', 'South America', 'Unexpected', 'White volcanic stone under a perfect sky.', 'Arequipa’s historic buildings are constructed largely from volcanic sillar.', ['Santa Catalina Monastery', 'Volcano views', 'Colca Canyon']),
  d('paraty', 'Paraty', 'Brazil', '🇧🇷', 'South America', 'Unexpected', 'Rain-softened streets at the forest’s edge.', 'Paraty was an important port during Brazil’s colonial gold trade.', ['Island boats', 'Colonial lanes', 'Atlantic rainforest']),
  d('punta-arenas', 'Punta Arenas', 'Chile', '🇨🇱', 'South America', 'Hidden', 'Wind at the bottom of the world.', 'Punta Arenas sits on the Strait of Magellan.', ['Patagonian gateways', 'Penguin colonies', 'Long sunsets']),
  d('cordoba', 'Córdoba', 'Argentina', '🇦🇷', 'South America', 'Familiar', 'University energy beneath old stone.', 'Córdoba is home to Argentina’s oldest university.', ['Jesuit architecture', 'Sierras', 'Café culture']),
  d('paramaribo', 'Paramaribo', 'Suriname', '🇸🇷', 'South America', 'Hidden', 'A river city with many origins.', 'Paramaribo’s historic inner city is a UNESCO World Heritage site.', ['Wooden architecture', 'Multicultural food', 'Riverfront evenings']),
  d('merida-venezuela', 'Mérida', 'Venezuela', '🇻🇪', 'South America', 'Hidden', 'Cloud forests above the ordinary.', 'Mérida is a major base for exploring Venezuela’s northern Andes.', ['Cable-car views', 'Mountain villages', 'High-altitude trails']),
  d('pucón', 'Pucón', 'Chile', '🇨🇱', 'South America', 'Hidden', 'A volcano watching over the lake.', 'Pucón lies beside Lake Villarrica in Chile’s Lake District.', ['Hot springs', 'Volcano hikes', 'Forest lakes']),
  d('cape-town', 'Cape Town', 'South Africa', '🇿🇦', 'Africa', 'Familiar', 'Where the mountain meets two oceans.', 'Table Mountain is one of the world’s oldest mountains.', ['Coastal drives', 'Mountain trails', 'Cape food and wine']),
  d('lalibela', 'Lalibela', 'Ethiopia', '🇪🇹', 'Africa', 'Familiar', 'Stone churches beneath the highland sky.', 'Lalibela is famous for churches carved directly into volcanic rock.', ['Rock churches', 'Highland landscapes', 'Ancient traditions']),
  d('zanzibar-city', 'Zanzibar City', 'Tanzania', '🇹🇿', 'Africa', 'Familiar', 'Spice air at the edge of the Indian Ocean.', 'Stone Town reflects centuries of Swahili, Arab, Indian, and European influence.', ['Spice tours', 'Dhow sails', 'Stone Town lanes']),
  d('dakar', 'Dakar', 'Senegal', '🇸🇳', 'Africa', 'Unexpected', 'Atlantic wind and a city in full color.', 'Dakar sits on the Cap-Vert Peninsula, Africa’s westernmost point.', ['Art scene', 'Island excursions', 'Wolof cuisine']),
  d('windhoek', 'Windhoek', 'Namibia', '🇳🇦', 'Africa', 'Unexpected', 'Clean lines beneath an immense sky.', 'Windhoek lies in a highland basin surrounded by dry mountains.', ['Namibian food', 'Craft markets', 'Desert gateways']),
  d('lamu', 'Lamu', 'Kenya', '🇰🇪', 'Africa', 'Hidden', 'An island where the streets have no cars.', 'Lamu Old Town is one of the oldest Swahili settlements in East Africa.', ['Dhow sailing', 'Swahili architecture', 'Quiet beaches']),
  d('saint-louis', 'Saint-Louis', 'Senegal', '🇸🇳', 'Africa', 'Hidden', 'Faded color at the mouth of the river.', 'Saint-Louis was the capital of French West Africa before Dakar.', ['River islands', 'Jazz festival', 'Colonial balconies']),
  d('asmara', 'Asmara', 'Eritrea', '🇪🇷', 'Africa', 'Hidden', 'Modernist lines in the highland air.', 'Asmara is known for its well-preserved Italian modernist architecture.', ['Architecture walks', 'Coffee culture', 'Highland climate']),
  d('meknes', 'Meknes', 'Morocco', '🇲🇦', 'Africa', 'Unexpected', 'Imperial Morocco without the rush.', 'Meknes is one of Morocco’s four imperial cities.', ['Monumental gates', 'Medina markets', 'Volubilis nearby']),
  d('kigali', 'Kigali', 'Rwanda', '🇷🇼', 'Africa', 'Unexpected', 'A city spread across a thousand hills.', 'Kigali is built across a series of rolling hills.', ['Hilltop views', 'Coffee culture', 'Volcano gateways']),
  d('maseru', 'Maseru', 'Lesotho', '🇱🇸', 'Africa', 'Hidden', 'A quiet capital beneath the mountain kingdom.', 'Lesotho is entirely surrounded by South Africa.', ['Mountain roads', 'Basotho crafts', 'Pony trekking']),
  d('antananarivo', 'Antananarivo', 'Madagascar', '🇲🇬', 'Africa', 'Unexpected', 'Red earth, high hills, long afternoons.', 'Antananarivo is built across ridges in Madagascar’s central highlands.', ['Highland markets', 'Malagasy cuisine', 'Craft neighborhoods']),
  d('mombasa', 'Mombasa', 'Kenya', '🇰🇪', 'Africa', 'Familiar', 'Salt air and centuries of trade.', 'Mombasa is one of the oldest ports on the East African coast.', ['Coral coast', 'Swahili food', 'Fort Jesus']),
  d('mbour', 'M’Bour', 'Senegal', '🇸🇳', 'Africa', 'Hidden', 'The sea arrives in bright colors.', 'M’Bour is one of Senegal’s major fishing centers.', ['Fishing harbor', 'Coastal markets', 'Petite Côte beaches']),
  d('victoria-seychelles', 'Victoria', 'Seychelles', '🇸🇨', 'Africa', 'Hidden', 'A small capital between forest and sea.', 'Victoria is one of the world’s smallest national capitals.', ['Island-hopping', 'Creole food', 'Granite beaches']),
  d('nairobi', 'Nairobi', 'Kenya', '🇰🇪', 'Africa', 'Familiar', 'Red earth, city pulse, open grassland.', 'Nairobi National Park lies just south of the city center.', ['Wildlife at the city edge', 'Nairobi galleries', 'Kenyan coffee']),
  d('melbourne', 'Melbourne', 'Australia', '🇦🇺', 'Oceania', 'Familiar', 'Good coffee, stranger weather.', 'Melbourne’s laneways began as service lanes and became cultural corridors.', ['Laneway art', 'Coffee culture', 'Coastal tram rides']),
  d('queenstown', 'Queenstown', 'New Zealand', '🇳🇿', 'Oceania', 'Familiar', 'Small town, outsized horizon.', 'Lake Wakatipu is known for a rhythmic rise and fall in water level.', ['Alpine trails', 'Lake air', 'Adventure sports']),
  d('hobart', 'Hobart', 'Australia', '🇦🇺', 'Oceania', 'Unexpected', 'Cold water, warm kitchens, southern light.', 'Hobart is Australia’s second-oldest capital city.', ['Bruny Island', 'MONA', 'Mountain views']),
  d('dunedin', 'Dunedin', 'New Zealand', '🇳🇿', 'Oceania', 'Unexpected', 'Scottish bones at the edge of the Pacific.', 'Dunedin’s name derives from the Scottish Gaelic name for Edinburgh.', ['Otago Peninsula', 'Wildlife', 'Historic architecture']),
  d('apia', 'Apia', 'Samoa', '🇼🇸', 'Oceania', 'Hidden', 'Rainforest green meeting the deep blue.', 'Apia sits on the north coast of Upolu.', ['Waterfalls', 'Polynesian culture', 'Coastal swimming']),
  d('port-vila', 'Port Vila', 'Vanuatu', '🇻🇺', 'Oceania', 'Hidden', 'Island time with a volcanic pulse.', 'Port Vila is built around a natural harbor on Efate.', ['Blue lagoons', 'Reef snorkeling', 'Melanesian markets']),
  d('launceston', 'Launceston', 'Australia', '🇦🇺', 'Oceania', 'Hidden', 'A river city with wilderness at its shoulder.', 'Launceston is one of Australia’s oldest cities.', ['Cataract Gorge', 'Tamar Valley', 'Tasmanian produce']),
  d('noumea', 'Nouméa', 'New Caledonia', '🇳🇨', 'Oceania', 'Unexpected', 'French light on a Pacific lagoon.', 'New Caledonia contains one of the world’s largest lagoon systems.', ['Lagoon beaches', 'Kanak culture', 'Coastal cafés']),
  d('longyearbyen', 'Longyearbyen', 'Svalbard', '🇸🇯', 'Arctic / cross-region', 'Hidden', 'The world feels wider at the edge of winter.', 'Longyearbyen is one of the world’s northernmost permanently inhabited settlements.', ['Polar night', 'Glacier tours', 'Arctic wildlife']),
];
