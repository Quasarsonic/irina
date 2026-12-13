export const lessonCategories = [
  { id: "tutti", label: "Tutti" },
  { id: "esercizi", label: "Esercizi" },
  { id: "classica", label: "Classica" },
  { id: "heumann", label: "Heumann" },
  { id: "moderno", label: "Moderno" },
] as const;

export type LessonCategory = (typeof lessonCategories)[number]["id"];

export type Lesson = {
  slug: string;
  title: string;
  author: string;
  category: Exclude<LessonCategory, "tutti">;
};

/**
 * Where the lesson files are served from. Each piece is `{slug}.webm`
 * (picture and audio) and `{slug}.webp` (still frame). Override with
 * NEXT_PUBLIC_LESSON_MEDIA_BASE when the files move to R2.
 */
export const lessonMediaBase =
  process.env.NEXT_PUBLIC_LESSON_MEDIA_BASE ?? "/media/lezioni";

export const lessons = [
  {
    slug: "un-pensiero-al-tramonto",
    title: "Un pensiero al tramonto",
    author: "S. Cangiano",
    category: "esercizi",
  },
  {
    slug: "esercizio-melodico",
    title: "Esercizio melodico",
    author: "S. Cangiano",
    category: "esercizi",
  },
  {
    slug: "gioco-sulle-dinamiche",
    title: "Gioco sulle dinamiche",
    author: "S. Cangiano",
    category: "esercizi",
  },
  {
    slug: "guardare-in-alto",
    title: "Guardare in alto",
    author: "S. Cangiano",
    category: "esercizi",
  },
  {
    slug: "casa-sul-lago",
    title: "Casa sul lago",
    author: "S. Cangiano",
    category: "esercizi",
  },
  {
    slug: "casa-sul-lago-2",
    title: "Casa sul lago 2",
    author: "S. Cangiano",
    category: "esercizi",
  },
  {
    slug: "un-organo-in-chiesa",
    title: "Un organo in chiesa",
    author: "S. Cangiano",
    category: "esercizi",
  },
  {
    slug: "un-pensiero",
    title: "Un pensiero",
    author: "S. Cangiano",
    category: "esercizi",
  },
  {
    slug: "time",
    title: "Time",
    author: "S. Cangiano",
    category: "esercizi",
  },
  {
    slug: "blue-soul",
    title: "Blue Soul",
    author: "James Bastien",
    category: "esercizi",
  },
  {
    slug: "jesu-joy",
    title: "Jesu, joy of man’s desiring",
    author: "Johann Sebastian Bach",
    category: "classica",
  },
  {
    slug: "moonlight",
    title: "Sonata al chiaro di luna",
    author: "Ludwig van Beethoven",
    category: "classica",
  },
  {
    slug: "canon-in-d",
    title: "Canone in re",
    author: "Johann Pachelbel",
    category: "classica",
  },
  {
    slug: "preludio-in-do",
    title: "Preludio in do maggiore",
    author: "Johann Sebastian Bach",
    category: "classica",
  },
  {
    slug: "tema-di-sonata",
    title: "Tema di sonata",
    author: "Wolfgang Amadeus Mozart",
    category: "classica",
  },
  {
    slug: "sinfonia-incompiuta",
    title: "La sinfonia incompiuta",
    author: "Franz Schubert",
    category: "classica",
  },
  {
    slug: "carol-of-the-bells",
    title: "Carol of the Bells",
    author: "Canto tradizionale ucraino",
    category: "classica",
  },
  {
    slug: "ice-crystals",
    title: "Ice Crystals",
    author: "H.-G. Heumann",
    category: "heumann",
  },
  {
    slug: "romantic-sleigh-ride",
    title: "Romantic Sleigh Ride",
    author: "H.-G. Heumann",
    category: "heumann",
  },
  {
    slug: "my-heart-will-go-on",
    title: "My Heart Will Go On",
    author: "James Horner",
    category: "moderno",
  },
  {
    slug: "winter-dreams",
    title: "Winter Dreams",
    author: "H.-G. Heumann",
    category: "heumann",
  },
  {
    slug: "time-for-reflection",
    title: "Time for Reflection",
    author: "H.-G. Heumann",
    category: "heumann",
  },
  {
    slug: "jurassic-park",
    title: "Theme from Jurassic Park",
    author: "John Williams",
    category: "moderno",
  },
  {
    slug: "autumn-mood",
    title: "Autumn Mood",
    author: "Sven Voolstra",
    category: "moderno",
  },
  {
    slug: "the-igloo",
    title: "The Igloo",
    author: "H.-G. Heumann",
    category: "heumann",
  },
  {
    slug: "clair-de-lune",
    title: "Clair de lune",
    author: "Claude Debussy",
    category: "classica",
  },
  {
    slug: "children",
    title: "Children",
    author: "Robert Miles",
    category: "moderno",
  },
  {
    slug: "sogno-damore",
    title: "Sogno d’amore",
    author: "Franz Liszt",
    category: "classica",
  },
  {
    slug: "preludio-chopin",
    title: "Preludio op. 28 n. 4",
    author: "Fryderyk Chopin",
    category: "classica",
  },
  {
    slug: "fantasia-improvviso-estratto",
    title: "Fantasia-Improvviso, estratto",
    author: "Fryderyk Chopin",
    category: "classica",
  },
  {
    slug: "fantasia-improvviso",
    title: "Fantasia-Improvviso op. 66",
    author: "Fryderyk Chopin",
    category: "classica",
  },
  {
    slug: "passacaglia",
    title: "Passacaglia",
    author: "Georg Friedrich Händel",
    category: "classica",
  },
  {
    slug: "van-gogh",
    title: "Van Gogh",
    author: "V. Aiello",
    category: "moderno",
  },
] as const satisfies readonly Lesson[];
