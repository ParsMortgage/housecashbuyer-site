// Photos from Unsplash (free to use under the Unsplash License), served from Unsplash's CDN.
export const photos = {
  hero: { id: "photo-1605276374104-dee2a0ed3cd6", alt: "Detached brick homes on a quiet street in the Greater Toronto Area" },
  porch: { id: "photo-1636988813513-8e237ec1d251", alt: "Red brick house with a large front porch" },
  doors: { id: "photo-1760037300592-016b01a1d6ff", alt: "Front doors of brick row houses" },
  brick: { id: "photo-1636988830120-5c0946c76f7a", alt: "Older brick house with a front porch" },
  aerial: { id: "photo-1766242037098-4568db035805", alt: "Aerial view of a suburban neighbourhood in autumn" },
  keys: { id: "photo-1741156386380-0236c72eb6f9", alt: "Holding house keys in front of a home's entrance" },
  kitchen: { id: "photo-1556912173-3bb406ef7e77", alt: "Bright renovated kitchen with white cabinets and a marble island" },
  family: { id: "photo-1606788075819-9574a6edfab3", alt: "Family sharing breakfast in a bright, sunny home" },
  moving: { id: "photo-1758523670969-dd1b1254062d", alt: "Couple carrying boxes and plants into their next home" },
  welcome: { id: "photo-1782332315880-0cbd785b1104", alt: "Parent and children walking up to a new home" },
  toronto: { id: "photo-1507992781348-310259076fe0", alt: "Toronto skyline and the CN Tower across Lake Ontario at golden hour" },
  mississauga: { id: "photo-1785369608209-caeed2ba78bb", alt: "Mississauga skyline with its curved towers" },
  hamilton: { id: "photo-1761141704778-aa7259b3decb", alt: "City skyline at sunset with a view of the water" },
  oakville: { id: "photo-1587577207520-177ccd2cb8ea", alt: "Red and white lighthouse on the Lake Ontario shore" },
  condo: { id: "photo-1784853879843-f3c5aacf2569", alt: "Modern condo building with balconies" },
  street: { id: "photo-1782024743331-54971f8136b7", alt: "Sunny street of traditional brick houses" },
} as const;

export type PhotoKey = keyof typeof photos;

export const photoUrl = (key: PhotoKey, w: number, h?: number) =>
  `https://images.unsplash.com/${photos[key].id}?auto=format&fit=crop&q=70&w=${w}${h ? `&h=${h}` : ""}`;
