/**
 * Interim atmosphere photography — real photographs from Unsplash, free for commercial use
 * under the Unsplash License (https://unsplash.com/license). No attribution is required, but
 * sources are listed here so they are easy to audit and replace.
 *
 * Deliberately chosen: places, stage light, fabric and outfits — no identifiable faces and
 * nothing that could be mistaken for a past Mr. IndiaNZ event, winner or contestant.
 * Organiser-approved photos set in Admin → Settings → Photography always take priority.
 */
const u = (id: string, w = 2000) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=78`;

export const STOCK = {
  /** Suited figure silhouetted against a lit window — unsplash.com/photos/2VA7xZx_l9Q */
  silhouette: u("photo-1513279031084-05d19a302602", 1800),
  /** Auckland harbour at night with the Sky Tower — unsplash.com/photos/euXdrn_43SI */
  hero: u("photo-1638664213515-346527a6d4e7", 2400),
  /** Auckland skyline at night with the Sky Tower — unsplash.com/photos/dNSmaSdmXmo */
  skyline: u("photo-1625943953573-6a8819878a22"),
  /** Gold metallic embroidery — unsplash.com/photos/8zSR5HjPJ9A */
  embroidery: u("photo-1791598638960-7931c1f83290"),
  /** White embroidered sherwani with red dupatta (face out of frame) — unsplash.com/photos/dF3nzZ8ZZK4 */
  culture: u("photo-1760080838961-4208536db385", 1200),
  /** Blue sherwani, seated (face out of frame) — unsplash.com/photos/4aTO4nORYgI */
  fashion: u("photo-1785613590152-63d713bc94b4", 1200),
  /** Purple stage light over an audience — unsplash.com/photos/o8Rgz9zkC9k */
  audience: u("photo-1567779013473-6cbdff716235", 1600),
  /** Single figure under a spotlight on a dark stage — unsplash.com/photos/d5-GkHQVlIM */
  spotlight: u("photo-1615754890634-69ac8bca7189", 1600),
  /** Runway show in progress — unsplash.com/photos/5Z9bgfRZLLE */
  runway: u("photo-1543728069-a3f97c5a2f32"),
  /** Purple stage beams — unsplash.com/photos/Kktui99obqY */
  beams: u("photo-1791855273041-ef21d9e2a25a"),
  /** Teal and purple spotlights through haze — unsplash.com/photos/QOajY0MNp8Y */
  haze: u("photo-1657208431551-cbf415b8ef26"),
  /** Golden crown on dark background — unsplash.com/photos/HBlXJVCtM2E */
  crown: u("photo-1742189415527-9149c0c546c8"),
} as const;

export const STOCK_HOST = "images.unsplash.com";
