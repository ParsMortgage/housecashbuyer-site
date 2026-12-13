// Photos from Unsplash (free to use under the Unsplash License), served from Unsplash's CDN.
export const photos = {
  hero: { id: "photo-1605276374104-dee2a0ed3cd6", alt: "Detached brick homes on a quiet street in the Greater Toronto Area" },
  porch: { id: "photo-1636988813513-8e237ec1d251", alt: "Red brick house with a large front porch" },
  doors: { id: "photo-1760037300592-016b01a1d6ff", alt: "Front doors of brick row houses" },
  brick: { id: "photo-1636988830120-5c0946c76f7a", alt: "Older brick house with a front porch" },
  aerial: { id: "photo-1766242037098-4568db035805", alt: "Aerial view of a suburban neighbourhood in autumn" },
  keys: { id: "photo-1741156386380-0236c72eb6f9", alt: "Holding house keys in front of a home's entrance" },
  kitchen: { id: "photo-1556912173-3bb406ef7e77", alt: "Bright renovated kitchen with white cabinets and a marble island" },
} as const;

export type PhotoKey = keyof typeof photos;

export const photoUrl = (key: PhotoKey, w: number, h?: number) =>
  `https://images.unsplash.com/${photos[key].id}?auto=format&fit=crop&q=70&w=${w}${h ? `&h=${h}` : ""}`;
