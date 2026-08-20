export type ImageReference = { image: string; sourcePage: string | null; pageTitle: string | null };

export const destinationImages: Record<string, ImageReference> = {
  "reykjavik": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Reykjav%C3%ADk%2C_view_from_Hallgr%C3%ADmskirkja_%282%29.jpg/3840px-Reykjav%C3%ADk%2C_view_from_Hallgr%C3%ADmskirkja_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Reykjav%C3%ADk",
    "pageTitle": "Reykjavík"
  },
  "kyoto": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Kyoto%2C_Japan_%2849667780482%29.jpg/3840px-Kyoto%2C_Japan_%2849667780482%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Kyoto",
    "pageTitle": "Kyoto"
  },
  "tbilisi": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/45/View_of_Tbilisi_from_Tabori_Church_2023-10-08-2.jpg/3840px-View_of_Tbilisi_from_Tabori_Church_2023-10-08-2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Tbilisi",
    "pageTitle": "Tbilisi"
  },
  "ljubljana": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c7/Ljubljana_Old_Town%2C_Slovenia_%28Old_Camera%29_%2833286165680%29.jpg/3840px-Ljubljana_Old_Town%2C_Slovenia_%28Old_Camera%29_%2833286165680%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Ljubljana",
    "pageTitle": "Ljubljana"
  },
  "bergen": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Bergen_panorama_at_night_-_panoramio_%281%29.jpg/3840px-Bergen_panorama_at_night_-_panoramio_%281%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Bergen",
    "pageTitle": "Bergen"
  },
  "bologna": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Torri_di_Bologna%2C_Bologna.jpg/3840px-Torri_di_Bologna%2C_Bologna.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Bologna",
    "pageTitle": "Bologna"
  },
  "sarajevo": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/e3/Sarajevo_City_Panorama.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Sarajevo",
    "pageTitle": "Sarajevo"
  },
  "porto": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Puente_Don_Luis_I%2C_Oporto%2C_Portugal%2C_2012-05-09%2C_DD_13.JPG/3840px-Puente_Don_Luis_I%2C_Oporto%2C_Portugal%2C_2012-05-09%2C_DD_13.JPG?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Porto",
    "pageTitle": "Porto"
  },
  "tallinn": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Raekoja_plats_at_night.jpg/3840px-Raekoja_plats_at_night.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Tallinn",
    "pageTitle": "Tallinn"
  },
  "plovdiv": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/%D0%9F%D0%BB%D0%BE%D0%B2%D0%B4%D0%B8%D0%B2.jpg/3840px-%D0%9F%D0%BB%D0%BE%D0%B2%D0%B4%D0%B8%D0%B2.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Plovdiv",
    "pageTitle": "Plovdiv"
  },
  "tromso": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b0/Troms%C3%B8_sentrum_%285835702754%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Troms%C3%B8",
    "pageTitle": "Tromsø"
  },
  "istanbul": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/cb/Historical_peninsula_and_modern_skyline_of_Istanbul.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Istanbul",
    "pageTitle": "Istanbul"
  },
  "udaipur": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/6/6f/Evening_view%2C_City_Palace%2C_Udaipur.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Udaipur",
    "pageTitle": "Udaipur"
  },
  "jaipur": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Jaipur",
    "pageTitle": "Jaipur"
  },
  "sapporo": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/54/SapporoCity_Skylines2020.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Sapporo",
    "pageTitle": "Sapporo"
  },
  "taipei": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Taipei_Skyline_2022.06.29.jpg/3840px-Taipei_Skyline_2022.06.29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Taipei",
    "pageTitle": "Taipei"
  },
  "george-town": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Skyline_of_George_Town%2C_Penang_at_night_Nov2024-29-17.jpg/3840px-Skyline_of_George_Town%2C_Penang_at_night_Nov2024-29-17.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/George_Town%2C_Penang",
    "pageTitle": "George Town, Penang"
  },
  "yogyakarta": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b8/Jogja_-_Tugu_Monument_%282025%29_-_img_06.jpg/3840px-Jogja_-_Tugu_Monument_%282025%29_-_img_06.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Yogyakarta",
    "pageTitle": "Yogyakarta"
  },
  "kochi": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/8f/Kochi_Skyline.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Kochi",
    "pageTitle": "Kochi"
  },
  "almaty": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/6/65/Almaty_K%C3%B6k_T%C3%B6be.jpg/3840px-Almaty_K%C3%B6k_T%C3%B6be.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Almaty",
    "pageTitle": "Almaty"
  },
  "samarkand": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/8/8c/RegistanSquare_Samarkand.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Samarkand",
    "pageTitle": "Samarkand"
  },
  "pokhara": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/Pokhara_Valley.jpg/3840px-Pokhara_Valley.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Pokhara",
    "pageTitle": "Pokhara"
  },
  "mandalay": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/f1/Mandalay_-_The_worship_of_Buddha.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Mandalay",
    "pageTitle": "Mandalay"
  },
  "vientiane": {
    "image": "https://upload.wikimedia.org/wikipedia/en/thumb/2/28/Vientiane_-_Patuxai_-_0003.jpg/3840px-Vientiane_-_Patuxai_-_0003.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Vientiane",
    "pageTitle": "Vientiane"
  },
  "kashgar": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7d/H%C3%ABytgah_Mosque%2C_Kashi_%2820230923100109%29.jpg/3840px-H%C3%ABytgah_Mosque%2C_Kashi_%2820230923100109%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Kashgar",
    "pageTitle": "Kashgar"
  },
  "matsuyama": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/9f/Matsuyama_montage.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Matsuyama",
    "pageTitle": "Matsuyama"
  },
  "galle": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/Galle_Fort.jpg/3840px-Galle_Fort.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Galle",
    "pageTitle": "Galle"
  },
  "baku": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/40/Baku_Montage.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Baku",
    "pageTitle": "Baku"
  },
  "tashkent": {
    "image": "https://upload.wikimedia.org/wikipedia/en/f/f6/Nest_One_Tashkent.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Tashkent",
    "pageTitle": "Tashkent"
  },
  "mexico-city": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Sobrevuelos_CDMX_HJ2A4913_%2825514321687%29_%28cropped%29.jpg/3840px-Sobrevuelos_CDMX_HJ2A4913_%2825514321687%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Mexico_City",
    "pageTitle": "Mexico City"
  },
  "new-orleans": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/cb/New_Orleans_from_the_Air_September_2019_-_Central_Business_District_Skyline_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/New_Orleans",
    "pageTitle": "New Orleans"
  },
  "vancouver": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/3/33/Skyline_of_Vancouver%2C_Canada.jpg/3840px-Skyline_of_Vancouver%2C_Canada.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Vancouver",
    "pageTitle": "Vancouver"
  },
  "oaxaca": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/bd/Oaxaqa_%2841%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Oaxaca",
    "pageTitle": "Oaxaca"
  },
  "quebec-city": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Quebec_City_skyline_from_L%C3%A9vis.jpg/3840px-Quebec_City_skyline_from_L%C3%A9vis.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Quebec_City",
    "pageTitle": "Quebec City"
  },
  "guadalajara": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/38/Panor%C3%A1mica_Guadalajara_desde_edificio_Bansi_hacia_norte_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Guadalajara",
    "pageTitle": "Guadalajara"
  },
  "antigua-guatemala": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b6/Antigua_-_Arco.jpg/3840px-Antigua_-_Arco.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Antigua_Guatemala",
    "pageTitle": "Antigua Guatemala"
  },
  "san-cristobal": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/a/a1/Montaje_de_San_Crist%C3%B3bal_de_Las_Casas.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/San_Crist%C3%B3bal_de_las_Casas",
    "pageTitle": "San Cristóbal de las Casas"
  },
  "havana": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/1/12/DJI_0197_crp_wiki.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Havana",
    "pageTitle": "Havana"
  },
  "belize-city": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/ef/Belize_City_Montage.jpeg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Belize_City",
    "pageTitle": "Belize City"
  },
  "kingston": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/9/99/PortofKingston.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Kingston%2C_Jamaica",
    "pageTitle": "Kingston, Jamaica"
  },
  "valparaiso": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/dd/Historic_Quarter_of_the_Seaport_City_of_Valpara%C3%ADso_04.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Valpara%C3%ADso",
    "pageTitle": "Valparaíso"
  },
  "salta": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/5/54/Panor%C3%A1mica_Ciudad_de_Salta.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Salta",
    "pageTitle": "Salta"
  },
  "sucre": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Sucre%2C_Capital_de_Bolivia.jpg/3840px-Sucre%2C_Capital_de_Bolivia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Sucre",
    "pageTitle": "Sucre"
  },
  "arequipa": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/20/Plaza_de_Armas%2C_Arequipa_2006.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Arequipa",
    "pageTitle": "Arequipa"
  },
  "paramaribo": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/d/de/Paramaribo_city_collage.png?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Paramaribo",
    "pageTitle": "Paramaribo"
  },
  "cape-town": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Camps_bay_%2853460319478%29_%28cropped%29.jpg/3840px-Camps_bay_%2853460319478%29_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Cape_Town",
    "pageTitle": "Cape Town"
  },
  "zanzibar-city": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/3/32/Malawi_Rd%2C_Zanzibar_Town%2C_Tanzania_-_panoramio.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Zanzibar_City",
    "pageTitle": "Zanzibar City"
  },
  "dakar": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/4/46/Dakar-Ind%C3%A9pendance.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Dakar",
    "pageTitle": "Dakar"
  },
  "windhoek": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/7/70/Christ_Church_in_Windhoek%2C_Namibia.jpg/3840px-Christ_Church_in_Windhoek%2C_Namibia.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Windhoek",
    "pageTitle": "Windhoek"
  },
  "meknes": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/2/29/Bab_Mansour_in_Meknes1732.jpg/3840px-Bab_Mansour_in_Meknes1732.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Meknes",
    "pageTitle": "Meknes"
  },
  "kigali": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/2d/High_Angle_View_Of_Kigali_City_Street_on_November_29%2C_2018._Emmanuel_Kwizera.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Kigali",
    "pageTitle": "Kigali"
  },
  "maseru": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/2/29/Maseru_City_CBD.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Maseru",
    "pageTitle": "Maseru"
  },
  "antananarivo": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Lake_Anosy%2C_Central_Antananarivo%2C_Capital_of_Madagascar%2C_Photo_by_Sascha_Grabow.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Antananarivo",
    "pageTitle": "Antananarivo"
  },
  "mombasa": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/f/f0/Mombasa_Island.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Mombasa",
    "pageTitle": "Mombasa"
  },
  "nairobi": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Nairobi_skyline_from_Gem_Hotel.jpg/3840px-Nairobi_skyline_from_Gem_Hotel.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Nairobi",
    "pageTitle": "Nairobi"
  },
  "melbourne": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/7/74/Melbourne_skyline_sor.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Melbourne",
    "pageTitle": "Melbourne"
  },
  "queenstown": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/c/c9/Queenstown_1_%288168013172%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Queenstown%2C_New_Zealand",
    "pageTitle": "Queenstown, New Zealand"
  },
  "hobart": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/e4/Franklin_Wharf_2015_b_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Hobart",
    "pageTitle": "Hobart"
  },
  "apia": {
    "image": "https://upload.wikimedia.org/wikipedia/en/thumb/a/a8/WS-apia-regierg.jpg/3840px-WS-apia-regierg.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Apia",
    "pageTitle": "Apia"
  },
  "port-vila": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/e/e8/Port_Vila_aerial.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled",
    "sourcePage": "https://en.wikipedia.org/wiki/Port_Vila",
    "pageTitle": "Port Vila"
  },
  "longyearbyen": {
    "image": "https://upload.wikimedia.org/wikipedia/commons/thumb/0/06/Longyearbyen-spisshus-2022.jpg/3840px-Longyearbyen-spisshus-2022.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail",
    "sourcePage": "https://en.wikipedia.org/wiki/Longyearbyen",
    "pageTitle": "Longyearbyen"
  }
};

export const imageVerification = [
  {
    "id": "reykjavik",
    "city": "Reykjavík",
    "country": "Iceland",
    "status": "ok",
    "pageTitle": "Reykjavík",
    "sourcePage": "https://en.wikipedia.org/wiki/Reykjav%C3%ADk"
  },
  {
    "id": "kyoto",
    "city": "Kyoto",
    "country": "Japan",
    "status": "ok",
    "pageTitle": "Kyoto",
    "sourcePage": "https://en.wikipedia.org/wiki/Kyoto"
  },
  {
    "id": "lisbon",
    "city": "Lisbon",
    "country": "Portugal",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "matera",
    "city": "Matera",
    "country": "Italy",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "tbilisi",
    "city": "Tbilisi",
    "country": "Georgia",
    "status": "ok",
    "pageTitle": "Tbilisi",
    "sourcePage": "https://en.wikipedia.org/wiki/Tbilisi"
  },
  {
    "id": "ljubljana",
    "city": "Ljubljana",
    "country": "Slovenia",
    "status": "ok",
    "pageTitle": "Ljubljana",
    "sourcePage": "https://en.wikipedia.org/wiki/Ljubljana"
  },
  {
    "id": "kotor",
    "city": "Kotor",
    "country": "Montenegro",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "bergen",
    "city": "Bergen",
    "country": "Norway",
    "status": "ok",
    "pageTitle": "Bergen",
    "sourcePage": "https://en.wikipedia.org/wiki/Bergen"
  },
  {
    "id": "bologna",
    "city": "Bologna",
    "country": "Italy",
    "status": "ok",
    "pageTitle": "Bologna",
    "sourcePage": "https://en.wikipedia.org/wiki/Bologna"
  },
  {
    "id": "sarajevo",
    "city": "Sarajevo",
    "country": "Bosnia and Herzegovina",
    "status": "ok",
    "pageTitle": "Sarajevo",
    "sourcePage": "https://en.wikipedia.org/wiki/Sarajevo"
  },
  {
    "id": "valletta",
    "city": "Valletta",
    "country": "Malta",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "porto",
    "city": "Porto",
    "country": "Portugal",
    "status": "ok",
    "pageTitle": "Porto",
    "sourcePage": "https://en.wikipedia.org/wiki/Porto"
  },
  {
    "id": "tallinn",
    "city": "Tallinn",
    "country": "Estonia",
    "status": "ok",
    "pageTitle": "Tallinn",
    "sourcePage": "https://en.wikipedia.org/wiki/Tallinn"
  },
  {
    "id": "gdansk",
    "city": "Gdańsk",
    "country": "Poland",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "riga",
    "city": "Riga",
    "country": "Latvia",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "cadiz",
    "city": "Cádiz",
    "country": "Spain",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "piran",
    "city": "Piran",
    "country": "Slovenia",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "sibiu",
    "city": "Sibiu",
    "country": "Romania",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "mostar",
    "city": "Mostar",
    "country": "Bosnia and Herzegovina",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "nafplio",
    "city": "Nafplio",
    "country": "Greece",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "utrecht",
    "city": "Utrecht",
    "country": "Netherlands",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "cork",
    "city": "Cork",
    "country": "Ireland",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "plovdiv",
    "city": "Plovdiv",
    "country": "Bulgaria",
    "status": "ok",
    "pageTitle": "Plovdiv",
    "sourcePage": "https://en.wikipedia.org/wiki/Plovdiv"
  },
  {
    "id": "lviv",
    "city": "Lviv",
    "country": "Ukraine",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "tromso",
    "city": "Tromsø",
    "country": "Norway",
    "status": "ok",
    "pageTitle": "Tromsø",
    "sourcePage": "https://en.wikipedia.org/wiki/Troms%C3%B8"
  },
  {
    "id": "luang-prabang",
    "city": "Luang Prabang",
    "country": "Laos",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "istanbul",
    "city": "Istanbul",
    "country": "Türkiye",
    "status": "ok",
    "pageTitle": "Istanbul",
    "sourcePage": "https://en.wikipedia.org/wiki/Istanbul"
  },
  {
    "id": "hoi-an",
    "city": "Hoi An",
    "country": "Vietnam",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "bishkek",
    "city": "Bishkek",
    "country": "Kyrgyzstan",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "udaipur",
    "city": "Udaipur",
    "country": "India",
    "status": "ok",
    "pageTitle": "Udaipur",
    "sourcePage": "https://en.wikipedia.org/wiki/Udaipur"
  },
  {
    "id": "jaipur",
    "city": "Jaipur",
    "country": "India",
    "status": "ok",
    "pageTitle": "Jaipur",
    "sourcePage": "https://en.wikipedia.org/wiki/Jaipur"
  },
  {
    "id": "kanazawa",
    "city": "Kanazawa",
    "country": "Japan",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "sapporo",
    "city": "Sapporo",
    "country": "Japan",
    "status": "ok",
    "pageTitle": "Sapporo",
    "sourcePage": "https://en.wikipedia.org/wiki/Sapporo"
  },
  {
    "id": "taipei",
    "city": "Taipei",
    "country": "Taiwan",
    "status": "ok",
    "pageTitle": "Taipei",
    "sourcePage": "https://en.wikipedia.org/wiki/Taipei"
  },
  {
    "id": "george-town",
    "city": "George Town",
    "country": "Malaysia",
    "status": "ok",
    "pageTitle": "George Town, Penang",
    "sourcePage": "https://en.wikipedia.org/wiki/George_Town%2C_Penang"
  },
  {
    "id": "yogyakarta",
    "city": "Yogyakarta",
    "country": "Indonesia",
    "status": "ok",
    "pageTitle": "Yogyakarta",
    "sourcePage": "https://en.wikipedia.org/wiki/Yogyakarta"
  },
  {
    "id": "kochi",
    "city": "Kochi",
    "country": "India",
    "status": "ok",
    "pageTitle": "Kochi",
    "sourcePage": "https://en.wikipedia.org/wiki/Kochi"
  },
  {
    "id": "almaty",
    "city": "Almaty",
    "country": "Kazakhstan",
    "status": "ok",
    "pageTitle": "Almaty",
    "sourcePage": "https://en.wikipedia.org/wiki/Almaty"
  },
  {
    "id": "samarkand",
    "city": "Samarkand",
    "country": "Uzbekistan",
    "status": "ok",
    "pageTitle": "Samarkand",
    "sourcePage": "https://en.wikipedia.org/wiki/Samarkand"
  },
  {
    "id": "pokhara",
    "city": "Pokhara",
    "country": "Nepal",
    "status": "ok",
    "pageTitle": "Pokhara",
    "sourcePage": "https://en.wikipedia.org/wiki/Pokhara"
  },
  {
    "id": "mandalay",
    "city": "Mandalay",
    "country": "Myanmar",
    "status": "ok",
    "pageTitle": "Mandalay",
    "sourcePage": "https://en.wikipedia.org/wiki/Mandalay"
  },
  {
    "id": "vientiane",
    "city": "Vientiane",
    "country": "Laos",
    "status": "ok",
    "pageTitle": "Vientiane",
    "sourcePage": "https://en.wikipedia.org/wiki/Vientiane"
  },
  {
    "id": "kashgar",
    "city": "Kashgar",
    "country": "China",
    "status": "ok",
    "pageTitle": "Kashgar",
    "sourcePage": "https://en.wikipedia.org/wiki/Kashgar"
  },
  {
    "id": "matsuyama",
    "city": "Matsuyama",
    "country": "Japan",
    "status": "ok",
    "pageTitle": "Matsuyama",
    "sourcePage": "https://en.wikipedia.org/wiki/Matsuyama"
  },
  {
    "id": "galle",
    "city": "Galle",
    "country": "Sri Lanka",
    "status": "ok",
    "pageTitle": "Galle",
    "sourcePage": "https://en.wikipedia.org/wiki/Galle"
  },
  {
    "id": "baku",
    "city": "Baku",
    "country": "Azerbaijan",
    "status": "ok",
    "pageTitle": "Baku",
    "sourcePage": "https://en.wikipedia.org/wiki/Baku"
  },
  {
    "id": "tashkent",
    "city": "Tashkent",
    "country": "Uzbekistan",
    "status": "ok",
    "pageTitle": "Tashkent",
    "sourcePage": "https://en.wikipedia.org/wiki/Tashkent"
  },
  {
    "id": "mexico-city",
    "city": "Mexico City",
    "country": "Mexico",
    "status": "ok",
    "pageTitle": "Mexico City",
    "sourcePage": "https://en.wikipedia.org/wiki/Mexico_City"
  },
  {
    "id": "new-orleans",
    "city": "New Orleans",
    "country": "United States",
    "status": "ok",
    "pageTitle": "New Orleans",
    "sourcePage": "https://en.wikipedia.org/wiki/New_Orleans"
  },
  {
    "id": "vancouver",
    "city": "Vancouver",
    "country": "Canada",
    "status": "ok",
    "pageTitle": "Vancouver",
    "sourcePage": "https://en.wikipedia.org/wiki/Vancouver"
  },
  {
    "id": "oaxaca",
    "city": "Oaxaca",
    "country": "Mexico",
    "status": "ok",
    "pageTitle": "Oaxaca",
    "sourcePage": "https://en.wikipedia.org/wiki/Oaxaca"
  },
  {
    "id": "quebec-city",
    "city": "Québec City",
    "country": "Canada",
    "status": "ok",
    "pageTitle": "Quebec City",
    "sourcePage": "https://en.wikipedia.org/wiki/Quebec_City"
  },
  {
    "id": "guadalajara",
    "city": "Guadalajara",
    "country": "Mexico",
    "status": "ok",
    "pageTitle": "Guadalajara",
    "sourcePage": "https://en.wikipedia.org/wiki/Guadalajara"
  },
  {
    "id": "antigua-guatemala",
    "city": "Antigua Guatemala",
    "country": "Guatemala",
    "status": "ok",
    "pageTitle": "Antigua Guatemala",
    "sourcePage": "https://en.wikipedia.org/wiki/Antigua_Guatemala"
  },
  {
    "id": "san-cristobal",
    "city": "San Cristóbal de las Casas",
    "country": "Mexico",
    "status": "ok",
    "pageTitle": "San Cristóbal de las Casas",
    "sourcePage": "https://en.wikipedia.org/wiki/San_Crist%C3%B3bal_de_las_Casas"
  },
  {
    "id": "havana",
    "city": "Havana",
    "country": "Cuba",
    "status": "ok",
    "pageTitle": "Havana",
    "sourcePage": "https://en.wikipedia.org/wiki/Havana"
  },
  {
    "id": "belize-city",
    "city": "Belize City",
    "country": "Belize",
    "status": "ok",
    "pageTitle": "Belize City",
    "sourcePage": "https://en.wikipedia.org/wiki/Belize_City"
  },
  {
    "id": "kingston",
    "city": "Kingston",
    "country": "Jamaica",
    "status": "ok",
    "pageTitle": "Kingston, Jamaica",
    "sourcePage": "https://en.wikipedia.org/wiki/Kingston%2C_Jamaica"
  },
  {
    "id": "st-johns",
    "city": "St. John’s",
    "country": "Antigua and Barbuda",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "whitehorse",
    "city": "Whitehorse",
    "country": "Canada",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "charleston",
    "city": "Charleston",
    "country": "United States",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "santa-fe",
    "city": "Santa Fe",
    "country": "United States",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "roseau",
    "city": "Roseau",
    "country": "Dominica",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "cusco",
    "city": "Cusco",
    "country": "Peru",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "cartagena",
    "city": "Cartagena",
    "country": "Colombia",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "valparaiso",
    "city": "Valparaíso",
    "country": "Chile",
    "status": "ok",
    "pageTitle": "Valparaíso",
    "sourcePage": "https://en.wikipedia.org/wiki/Valpara%C3%ADso"
  },
  {
    "id": "salta",
    "city": "Salta",
    "country": "Argentina",
    "status": "ok",
    "pageTitle": "Salta",
    "sourcePage": "https://en.wikipedia.org/wiki/Salta"
  },
  {
    "id": "sucre",
    "city": "Sucre",
    "country": "Bolivia",
    "status": "ok",
    "pageTitle": "Sucre",
    "sourcePage": "https://en.wikipedia.org/wiki/Sucre"
  },
  {
    "id": "arequipa",
    "city": "Arequipa",
    "country": "Peru",
    "status": "ok",
    "pageTitle": "Arequipa",
    "sourcePage": "https://en.wikipedia.org/wiki/Arequipa"
  },
  {
    "id": "paraty",
    "city": "Paraty",
    "country": "Brazil",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "punta-arenas",
    "city": "Punta Arenas",
    "country": "Chile",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "cordoba",
    "city": "Córdoba",
    "country": "Argentina",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "paramaribo",
    "city": "Paramaribo",
    "country": "Suriname",
    "status": "ok",
    "pageTitle": "Paramaribo",
    "sourcePage": "https://en.wikipedia.org/wiki/Paramaribo"
  },
  {
    "id": "merida-venezuela",
    "city": "Mérida",
    "country": "Venezuela",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "pucón",
    "city": "Pucón",
    "country": "Chile",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "cape-town",
    "city": "Cape Town",
    "country": "South Africa",
    "status": "ok",
    "pageTitle": "Cape Town",
    "sourcePage": "https://en.wikipedia.org/wiki/Cape_Town"
  },
  {
    "id": "lalibela",
    "city": "Lalibela",
    "country": "Ethiopia",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "zanzibar-city",
    "city": "Zanzibar City",
    "country": "Tanzania",
    "status": "ok",
    "pageTitle": "Zanzibar City",
    "sourcePage": "https://en.wikipedia.org/wiki/Zanzibar_City"
  },
  {
    "id": "dakar",
    "city": "Dakar",
    "country": "Senegal",
    "status": "ok",
    "pageTitle": "Dakar",
    "sourcePage": "https://en.wikipedia.org/wiki/Dakar"
  },
  {
    "id": "windhoek",
    "city": "Windhoek",
    "country": "Namibia",
    "status": "ok",
    "pageTitle": "Windhoek",
    "sourcePage": "https://en.wikipedia.org/wiki/Windhoek"
  },
  {
    "id": "lamu",
    "city": "Lamu",
    "country": "Kenya",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "saint-louis",
    "city": "Saint-Louis",
    "country": "Senegal",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "asmara",
    "city": "Asmara",
    "country": "Eritrea",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "meknes",
    "city": "Meknes",
    "country": "Morocco",
    "status": "ok",
    "pageTitle": "Meknes",
    "sourcePage": "https://en.wikipedia.org/wiki/Meknes"
  },
  {
    "id": "kigali",
    "city": "Kigali",
    "country": "Rwanda",
    "status": "ok",
    "pageTitle": "Kigali",
    "sourcePage": "https://en.wikipedia.org/wiki/Kigali"
  },
  {
    "id": "maseru",
    "city": "Maseru",
    "country": "Lesotho",
    "status": "ok",
    "pageTitle": "Maseru",
    "sourcePage": "https://en.wikipedia.org/wiki/Maseru"
  },
  {
    "id": "antananarivo",
    "city": "Antananarivo",
    "country": "Madagascar",
    "status": "ok",
    "pageTitle": "Antananarivo",
    "sourcePage": "https://en.wikipedia.org/wiki/Antananarivo"
  },
  {
    "id": "mombasa",
    "city": "Mombasa",
    "country": "Kenya",
    "status": "ok",
    "pageTitle": "Mombasa",
    "sourcePage": "https://en.wikipedia.org/wiki/Mombasa"
  },
  {
    "id": "mbour",
    "city": "M’Bour",
    "country": "Senegal",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "victoria-seychelles",
    "city": "Victoria",
    "country": "Seychelles",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "nairobi",
    "city": "Nairobi",
    "country": "Kenya",
    "status": "ok",
    "pageTitle": "Nairobi",
    "sourcePage": "https://en.wikipedia.org/wiki/Nairobi"
  },
  {
    "id": "melbourne",
    "city": "Melbourne",
    "country": "Australia",
    "status": "ok",
    "pageTitle": "Melbourne",
    "sourcePage": "https://en.wikipedia.org/wiki/Melbourne"
  },
  {
    "id": "queenstown",
    "city": "Queenstown",
    "country": "New Zealand",
    "status": "ok",
    "pageTitle": "Queenstown, New Zealand",
    "sourcePage": "https://en.wikipedia.org/wiki/Queenstown%2C_New_Zealand"
  },
  {
    "id": "hobart",
    "city": "Hobart",
    "country": "Australia",
    "status": "ok",
    "pageTitle": "Hobart",
    "sourcePage": "https://en.wikipedia.org/wiki/Hobart"
  },
  {
    "id": "dunedin",
    "city": "Dunedin",
    "country": "New Zealand",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "apia",
    "city": "Apia",
    "country": "Samoa",
    "status": "ok",
    "pageTitle": "Apia",
    "sourcePage": "https://en.wikipedia.org/wiki/Apia"
  },
  {
    "id": "port-vila",
    "city": "Port Vila",
    "country": "Vanuatu",
    "status": "ok",
    "pageTitle": "Port Vila",
    "sourcePage": "https://en.wikipedia.org/wiki/Port_Vila"
  },
  {
    "id": "launceston",
    "city": "Launceston",
    "country": "Australia",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "noumea",
    "city": "Nouméa",
    "country": "New Caledonia",
    "status": "missing-image",
    "pageTitle": null,
    "sourcePage": null
  },
  {
    "id": "longyearbyen",
    "city": "Longyearbyen",
    "country": "Svalbard",
    "status": "ok",
    "pageTitle": "Longyearbyen",
    "sourcePage": "https://en.wikipedia.org/wiki/Longyearbyen"
  }
] as const;
