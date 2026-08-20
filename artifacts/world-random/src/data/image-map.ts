/**
 * Test image mapping system.
 *
 * Every entry is an explicit city ID -> fixed image reference association.
 * This file deliberately contains only the five requested test destinations.
 * No search query, AI selection, country image, or fallback is used.
 */
export type ImageReference = {
  city: string;
  country: string;
  image: string;
  sourcePage: string;
};

export const destinationImages: Record<string, ImageReference> = {
  reykjavik: {
    city: 'Reykjavík',
    country: 'Iceland',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/0/04/Reykjav%C3%ADk%2C_view_from_Hallgr%C3%ADmskirkja_%282%29.jpg/3840px-Reykjav%C3%ADk%2C_view_from_Hallgr%C3%ADmskirkja_%282%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    sourcePage: 'https://en.wikipedia.org/wiki/Reykjav%C3%ADk',
  },
  melbourne: {
    city: 'Melbourne',
    country: 'Australia',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/7/74/Melbourne_skyline_sor.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail_unscaled',
    sourcePage: 'https://en.wikipedia.org/wiki/Melbourne',
  },
  kyoto: {
    city: 'Kyoto',
    country: 'Japan',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Kyoto%2C_Japan_%2849667780482%29.jpg/3840px-Kyoto%2C_Japan_%2849667780482%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=thumbnail',
    sourcePage: 'https://en.wikipedia.org/wiki/Kyoto',
  },
  'new-york-city': {
    city: 'New York City',
    country: 'United States',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/7/7a/View_of_Empire_State_Building_from_Rockefeller_Center_New_York_City_dllu_%28cropped%29.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=original',
    sourcePage: 'https://en.wikipedia.org/wiki/New_York_City',
  },
  marrakech: {
    city: 'Marrakech',
    country: 'Morocco',
    image:
      'https://upload.wikimedia.org/wikipedia/commons/9/9c/Pavillon_Menarag%C3%A4rten.jpg?utm_source=en.wikipedia.org&utm_campaign=api&utm_content=original',
    sourcePage: 'https://en.wikipedia.org/wiki/Marrakesh',
  },
} as const;

export const imageVerification = Object.entries(destinationImages).map(([id, reference]) => ({
  id,
  city: reference.city,
  country: reference.country,
  status: 'explicit-fixed-reference' as const,
  image: reference.image,
  sourcePage: reference.sourcePage,
}));