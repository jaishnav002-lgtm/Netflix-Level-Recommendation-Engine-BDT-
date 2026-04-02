export interface CastMemberData {
  name: string;
  role: string;
  character?: string;
  photo: string;
}

export interface Movie {
  id: string;
  title: string;
  year: number;
  genre: string[];
  rating: number;
  duration: string;
  poster: string;
  backdrop: string;
  description: string;
  scenes: Scene[];
  cast: CastMemberData[];
  crew: CastMemberData[];
  trailerYoutubeId?: string;
}

export interface Scene {
  id: string;
  movieId: string;
  title: string;
  timestamp: string;
  mood: string[];
  thumbnail: string;
  description: string;
  intensity: number;
}

export interface UserProfile {
  name: string;
  avatar: string;
  favoriteScenes: string[];
  watchHistory: string[];
}

const castPhotos = [
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=200&fit=crop&crop=face",
];

export const movies: Movie[] = [
  {
    id: "1", title: "Stranger Things", year: 2016, genre: ["Sci-Fi", "Horror", "Drama"],
    rating: 8.7, duration: "4 Seasons", poster: "/posters/stranger-things.jpg",
    backdrop: "/backdrops/stranger-things.jpg",
    description: "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one very strange little girl.",
    trailerYoutubeId: "b9EkMc79ZSU",
    cast: [
      { name: "Millie Bobby Brown", role: "Actor", character: "Eleven", photo: castPhotos[1] },
      { name: "Finn Wolfhard", role: "Actor", character: "Mike Wheeler", photo: castPhotos[2] },
      { name: "Winona Ryder", role: "Actor", character: "Joyce Byers", photo: castPhotos[3] },
      { name: "David Harbour", role: "Actor", character: "Jim Hopper", photo: castPhotos[0] },
      { name: "Gaten Matarazzo", role: "Actor", character: "Dustin Henderson", photo: castPhotos[4] },
    ],
    crew: [
      { name: "The Duffer Brothers", role: "Creators / Directors", photo: castPhotos[4] },
      { name: "Shawn Levy", role: "Executive Producer", photo: castPhotos[0] },
      { name: "Kyle Dixon", role: "Composer", photo: castPhotos[2] },
      { name: "Michael Stein", role: "Composer", photo: castPhotos[5] },
    ],
    scenes: [
      { id: "s1", movieId: "1", title: "The Upside Down Reveal", timestamp: "00:42:15", mood: ["Eerie", "Suspenseful", "Shocking"], thumbnail: "https://images.unsplash.com/photo-1509248961085-879b7tried36?w=500&h=280&fit=crop", description: "The terrifying alternate dimension is revealed for the first time, changing everything we know.", intensity: 9 },
      { id: "s2", movieId: "1", title: "Eleven's Telekinesis", timestamp: "00:28:30", mood: ["Thrilling", "Intense", "Epic"], thumbnail: "https://images.unsplash.com/photo-1518676590747-1e3dcf5a0e32?w=500&h=280&fit=crop", description: "Eleven uses her powers to save her friends in a jaw-dropping display of telekinetic force.", intensity: 10 },
    ]
  },
  {
    id: "2", title: "Breaking Bad", year: 2008, genre: ["Crime", "Drama", "Thriller"],
    rating: 9.5, duration: "5 Seasons", poster: "/posters/breaking-bad.jpg",
    backdrop: "/backdrops/breaking-bad.jpg",
    description: "A high school chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine in order to secure his family's future.",
    trailerYoutubeId: "HhesaQXLuRY",
    cast: [
      { name: "Bryan Cranston", role: "Actor", character: "Walter White", photo: castPhotos[0] },
      { name: "Aaron Paul", role: "Actor", character: "Jesse Pinkman", photo: castPhotos[2] },
      { name: "Anna Gunn", role: "Actor", character: "Skyler White", photo: castPhotos[1] },
      { name: "Dean Norris", role: "Actor", character: "Hank Schrader", photo: castPhotos[4] },
    ],
    crew: [
      { name: "Vince Gilligan", role: "Creator / Writer", photo: castPhotos[4] },
      { name: "Michelle MacLaren", role: "Director", photo: castPhotos[5] },
      { name: "Dave Porter", role: "Composer", photo: castPhotos[2] },
      { name: "Michael Slovis", role: "Cinematographer", photo: castPhotos[0] },
    ],
    scenes: [
      { id: "s3", movieId: "2", title: "Say My Name", timestamp: "05:07:22", mood: ["Intense", "Dramatic", "Epic"], thumbnail: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=500&h=280&fit=crop", description: "Walter White demands respect in one of television's most iconic confrontations.", intensity: 10 },
      { id: "s4", movieId: "2", title: "I Am The Danger", timestamp: "04:06:45", mood: ["Thrilling", "Shocking", "Intense"], thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=280&fit=crop", description: "Walter reveals his true nature in a chilling monologue that defines the series.", intensity: 9 },
    ]
  },
  {
    id: "3", title: "The Dark Knight", year: 2008, genre: ["Action", "Crime", "Drama"],
    rating: 9.0, duration: "2h 32m", poster: "/posters/dark-knight.jpg",
    backdrop: "/backdrops/dark-knight.jpg",
    description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    trailerYoutubeId: "EXeTwQWrcwY",
    cast: [
      { name: "Christian Bale", role: "Actor", character: "Bruce Wayne / Batman", photo: castPhotos[0] },
      { name: "Heath Ledger", role: "Actor", character: "The Joker", photo: castPhotos[2] },
      { name: "Aaron Eckhart", role: "Actor", character: "Harvey Dent", photo: castPhotos[4] },
      { name: "Maggie Gyllenhaal", role: "Actor", character: "Rachel Dawes", photo: castPhotos[3] },
    ],
    crew: [
      { name: "Christopher Nolan", role: "Director / Writer", photo: castPhotos[4] },
      { name: "Hans Zimmer", role: "Composer", photo: castPhotos[0] },
      { name: "Wally Pfister", role: "Cinematographer", photo: castPhotos[2] },
      { name: "Emma Thomas", role: "Producer", photo: castPhotos[5] },
    ],
    scenes: [
      { id: "s5", movieId: "3", title: "Interrogation Scene", timestamp: "01:22:10", mood: ["Intense", "Dramatic", "Thrilling"], thumbnail: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500&h=280&fit=crop", description: "Batman confronts the Joker in a battle of wills that exposes the thin line between heroism and chaos.", intensity: 10 },
      { id: "s6", movieId: "3", title: "Truck Flip Chase", timestamp: "01:45:30", mood: ["Action", "Epic", "Intense"], thumbnail: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=500&h=280&fit=crop", description: "The Batpod takes down an 18-wheeler in one of cinema's most spectacular practical stunts.", intensity: 10 },
    ]
  },
  {
    id: "4", title: "Inception", year: 2010, genre: ["Sci-Fi", "Action", "Thriller"],
    rating: 8.8, duration: "2h 28m", poster: "/posters/inception.jpg",
    backdrop: "/backdrops/inception.jpg",
    description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    trailerYoutubeId: "8hP9D6kZseM",
    cast: [
      { name: "Leonardo DiCaprio", role: "Actor", character: "Dom Cobb", photo: castPhotos[0] },
      { name: "Joseph Gordon-Levitt", role: "Actor", character: "Arthur", photo: castPhotos[2] },
      { name: "Ellen Page", role: "Actor", character: "Ariadne", photo: castPhotos[1] },
      { name: "Tom Hardy", role: "Actor", character: "Eames", photo: castPhotos[4] },
    ],
    crew: [
      { name: "Christopher Nolan", role: "Director / Writer", photo: castPhotos[4] },
      { name: "Hans Zimmer", role: "Composer", photo: castPhotos[0] },
      { name: "Wally Pfister", role: "Cinematographer", photo: castPhotos[2] },
      { name: "Emma Thomas", role: "Producer", photo: castPhotos[5] },
    ],
    scenes: [
      { id: "s7", movieId: "4", title: "Hallway Fight", timestamp: "01:15:00", mood: ["Action", "Thrilling", "Epic"], thumbnail: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=500&h=280&fit=crop", description: "Arthur fights in a rotating hallway as gravity shifts in the dream within a dream.", intensity: 10 },
      { id: "s8", movieId: "4", title: "The Spinning Top Ending", timestamp: "02:26:30", mood: ["Suspenseful", "Dramatic", "Shocking"], thumbnail: "https://images.unsplash.com/photo-1518676590747-1e3dcf5a0e32?w=500&h=280&fit=crop", description: "The final moments leave audiences questioning reality as the top spins on.", intensity: 8 },
    ]
  },
  {
    id: "5", title: "Squid Game", year: 2021, genre: ["Thriller", "Drama", "Action"],
    rating: 8.0, duration: "2 Seasons", poster: "/posters/squid-game.jpg",
    backdrop: "/backdrops/squid-game.jpg",
    description: "Hundreds of cash-strapped players accept a strange invitation to compete in children's games. Inside, a tempting prize awaits with deadly high stakes.",
    trailerYoutubeId: "oqxAJKy0ii4",
    cast: [
      { name: "Lee Jung-jae", role: "Actor", character: "Seong Gi-hun", photo: castPhotos[0] },
      { name: "Park Hae-soo", role: "Actor", character: "Cho Sang-woo", photo: castPhotos[2] },
      { name: "Wi Ha-joon", role: "Actor", character: "Hwang Jun-ho", photo: castPhotos[4] },
      { name: "Jung Ho-yeon", role: "Actor", character: "Kang Sae-byeok", photo: castPhotos[3] },
    ],
    crew: [
      { name: "Hwang Dong-hyuk", role: "Creator / Director", photo: castPhotos[4] },
      { name: "Jung Jae-il", role: "Composer", photo: castPhotos[0] },
      { name: "Lee Ha-jun", role: "Production Designer", photo: castPhotos[2] },
    ],
    scenes: [
      { id: "s9", movieId: "5", title: "Red Light, Green Light", timestamp: "00:38:00", mood: ["Horror", "Intense", "Shocking"], thumbnail: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=500&h=280&fit=crop", description: "The first deadly game reveals the true nature of the competition in a horrifying twist.", intensity: 10 },
      { id: "s10", movieId: "5", title: "Glass Bridge", timestamp: "01:35:10", mood: ["Suspenseful", "Intense", "Dramatic"], thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=280&fit=crop", description: "Players must cross a bridge of glass panels, guessing which ones will hold their weight.", intensity: 9 },
    ]
  },
  {
    id: "6", title: "Interstellar", year: 2014, genre: ["Sci-Fi", "Drama", "Adventure"],
    rating: 8.7, duration: "2h 49m", poster: "/posters/interstellar.jpg",
    backdrop: "/backdrops/interstellar.jpg",
    description: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot is tasked with piloting a spacecraft along with a team of researchers to find a new planet for humans.",
    trailerYoutubeId: "zSWdZVtXT7E",
    cast: [
      { name: "Matthew McConaughey", role: "Actor", character: "Joseph Cooper", photo: castPhotos[0] },
      { name: "Anne Hathaway", role: "Actor", character: "Dr. Amelia Brand", photo: castPhotos[1] },
      { name: "Jessica Chastain", role: "Actor", character: "Murph (Adult)", photo: castPhotos[3] },
      { name: "Michael Caine", role: "Actor", character: "Professor Brand", photo: castPhotos[4] },
    ],
    crew: [
      { name: "Christopher Nolan", role: "Director / Writer", photo: castPhotos[4] },
      { name: "Hans Zimmer", role: "Composer", photo: castPhotos[0] },
      { name: "Hoyte van Hoytema", role: "Cinematographer", photo: castPhotos[2] },
      { name: "Kip Thorne", role: "Scientific Consultant", photo: castPhotos[5] },
    ],
    scenes: [
      { id: "s11", movieId: "6", title: "Docking Scene", timestamp: "02:05:00", mood: ["Thrilling", "Epic", "Intense"], thumbnail: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=500&h=280&fit=crop", description: "Cooper attempts an impossible spinning dock with Hans Zimmer's organ score reaching a crescendo.", intensity: 10 },
      { id: "s12", movieId: "6", title: "Murph's Message", timestamp: "01:22:30", mood: ["Emotional", "Bittersweet", "Dramatic"], thumbnail: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=500&h=280&fit=crop", description: "Cooper watches decades of messages from his children after time dilation on Miller's planet.", intensity: 9 },
    ]
  },
  {
    id: "7", title: "Money Heist", year: 2017, genre: ["Crime", "Thriller", "Drama"],
    rating: 8.2, duration: "5 Seasons", poster: "/posters/money-heist.jpg",
    backdrop: "/backdrops/money-heist.jpg",
    description: "An unusual group of robbers attempt to carry out the most perfect robbery in Spanish history - stealing 2.4 billion euros from the Royal Mint of Spain.",
    trailerYoutubeId: "_InqQJRqGW4",
    cast: [
      { name: "Álvaro Morte", role: "Actor", character: "The Professor", photo: castPhotos[0] },
      { name: "Úrsula Corberó", role: "Actor", character: "Tokyo", photo: castPhotos[1] },
      { name: "Pedro Alonso", role: "Actor", character: "Berlin", photo: castPhotos[2] },
      { name: "Itziar Ituño", role: "Actor", character: "Raquel Murillo", photo: castPhotos[3] },
    ],
    crew: [
      { name: "Álex Pina", role: "Creator / Writer", photo: castPhotos[4] },
      { name: "Jesús Colmenar", role: "Director", photo: castPhotos[0] },
      { name: "Manel Santisteban", role: "Composer", photo: castPhotos[2] },
    ],
    scenes: [
      { id: "s13", movieId: "7", title: "Bella Ciao", timestamp: "01:15:00", mood: ["Emotional", "Epic", "Dramatic"], thumbnail: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500&h=280&fit=crop", description: "The iconic Bella Ciao song plays as the heist team shares a powerful moment of unity.", intensity: 8 },
      { id: "s14", movieId: "7", title: "The Professor's Plan Unfolds", timestamp: "00:55:30", mood: ["Suspenseful", "Thrilling", "Intense"], thumbnail: "https://images.unsplash.com/photo-1518676590747-1e3dcf5a0e32?w=500&h=280&fit=crop", description: "Every move has been calculated. The Professor reveals the genius behind his master plan.", intensity: 9 },
    ]
  },
  {
    id: "8", title: "Peaky Blinders", year: 2013, genre: ["Crime", "Drama", "Thriller"],
    rating: 8.8, duration: "6 Seasons", poster: "/posters/peaky-blinders.jpg",
    backdrop: "/backdrops/peaky-blinders.jpg",
    description: "A gangster family epic set in 1900s England, centering on a gang who sew razor blades in the peaks of their caps, and their fierce boss Tommy Shelby.",
    trailerYoutubeId: "lcvUGs3xaDM",
    cast: [
      { name: "Cillian Murphy", role: "Actor", character: "Tommy Shelby", photo: castPhotos[0] },
      { name: "Paul Anderson", role: "Actor", character: "Arthur Shelby", photo: castPhotos[2] },
      { name: "Helen McCrory", role: "Actor", character: "Polly Gray", photo: castPhotos[3] },
      { name: "Tom Hardy", role: "Actor", character: "Alfie Solomons", photo: castPhotos[4] },
    ],
    crew: [
      { name: "Steven Knight", role: "Creator / Writer", photo: castPhotos[4] },
      { name: "Anthony Byrne", role: "Director", photo: castPhotos[0] },
      { name: "Anna Calvi", role: "Composer", photo: castPhotos[5] },
    ],
    scenes: [
      { id: "s15", movieId: "8", title: "Tommy's Power Move", timestamp: "00:48:00", mood: ["Intense", "Dramatic", "Gritty"], thumbnail: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=500&h=280&fit=crop", description: "Tommy Shelby makes a calculated power play that changes the balance of the criminal underworld.", intensity: 9 },
      { id: "s16", movieId: "8", title: "By Order of the Peaky Blinders", timestamp: "01:05:30", mood: ["Epic", "Action", "Intense"], thumbnail: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=500&h=280&fit=crop", description: "The Shelby family delivers justice their own way in an iconic slow-motion sequence.", intensity: 10 },
    ]
  },
];

// ========== SHORT FILMS ==========

export interface ShortFilm {
  id: string;
  title: string;
  genre: string; // Primary genre: "Action" | "Comedy" | "Romance"
  tags: string[]; // moods/sub-genres
  videoUrl: string; // Direct MP4 URL
  duration: string;
  description: string;
  thumbnail: string;
  year: number;
  rating: number;
}

export const shortFilms: ShortFilm[] = [
  // ACTION
  {
    id: "sf1", title: "Urban Chase", genre: "Action",
    tags: ["Action", "Intense", "Thrilling", "Urban"],
    videoUrl: "https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_30fps.mp4",
    duration: "0:30",
    description: "A high-octane chase through neon-lit city streets at night.",
    thumbnail: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=500&h=280&fit=crop",
    year: 2023, rating: 8.1
  },
  {
    id: "sf2", title: "Storm Rider", genre: "Action",
    tags: ["Action", "Epic", "Intense", "Survival"],
    videoUrl: "https://videos.pexels.com/video-files/1093662/1093662-hd_1920_1080_30fps.mp4",
    duration: "0:22",
    description: "A lone surfer battles massive ocean waves in an adrenaline-pumping ride.",
    thumbnail: "https://images.unsplash.com/photo-1502680390548-bdbac40ae2ea?w=500&h=280&fit=crop",
    year: 2022, rating: 7.9
  },
  {
    id: "sf3", title: "Wildfire Sprint", genre: "Action",
    tags: ["Suspenseful", "Intense", "Thrilling", "Nature"],
    videoUrl: "https://videos.pexels.com/video-files/3571264/3571264-uhd_2560_1440_30fps.mp4",
    duration: "0:18",
    description: "Racing against a spreading wildfire through a dense forest landscape.",
    thumbnail: "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=500&h=280&fit=crop",
    year: 2023, rating: 7.5
  },
  {
    id: "sf4", title: "Night Descent", genre: "Action",
    tags: ["Horror", "Intense", "Suspenseful", "Shocking"],
    videoUrl: "https://videos.pexels.com/video-files/855564/855564-hd_1920_1080_24fps.mp4",
    duration: "0:15",
    description: "A mysterious descent into darkness where something lurks below.",
    thumbnail: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=500&h=280&fit=crop",
    year: 2021, rating: 7.8
  },
  // COMEDY
  {
    id: "sf5", title: "Kitchen Chaos", genre: "Comedy",
    tags: ["Absurd", "Funny", "Whimsical", "Creative"],
    videoUrl: "https://videos.pexels.com/video-files/4253542/4253542-uhd_2560_1440_25fps.mp4",
    duration: "0:20",
    description: "A cooking session goes hilariously wrong as ingredients take on a life of their own.",
    thumbnail: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=280&fit=crop",
    year: 2022, rating: 8.2
  },
  {
    id: "sf6", title: "The Cat Boss", genre: "Comedy",
    tags: ["Funny", "Heartwarming", "Whimsical", "Family"],
    videoUrl: "https://videos.pexels.com/video-files/855282/855282-hd_1920_1080_24fps.mp4",
    duration: "0:12",
    description: "A cat takes over a home office and runs the household with iron paws.",
    thumbnail: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&h=280&fit=crop",
    year: 2023, rating: 8.0
  },
  {
    id: "sf7", title: "Dance Off", genre: "Comedy",
    tags: ["Funny", "Creative", "Energetic", "Artistic"],
    videoUrl: "https://videos.pexels.com/video-files/4065924/4065924-uhd_2560_1440_24fps.mp4",
    duration: "0:25",
    description: "An impromptu dance battle erupts between strangers on the street.",
    thumbnail: "https://images.unsplash.com/photo-1518676590747-1e3dcf5a0e32?w=500&h=280&fit=crop",
    year: 2022, rating: 7.6
  },
  {
    id: "sf8", title: "Puppy Problems", genre: "Comedy",
    tags: ["Funny", "Heartwarming", "Family", "Satirical"],
    videoUrl: "https://videos.pexels.com/video-files/4491621/4491621-uhd_2560_1440_24fps.mp4",
    duration: "0:16",
    description: "A puppy discovers its reflection for the first time and chaos ensues.",
    thumbnail: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=500&h=280&fit=crop",
    year: 2021, rating: 8.4
  },
  // ROMANCE
  {
    id: "sf9", title: "Sunset Letters", genre: "Romance",
    tags: ["Romantic", "Emotional", "Heartwarming", "Dramatic"],
    videoUrl: "https://videos.pexels.com/video-files/854669/854669-hd_1280_720_30fps.mp4",
    duration: "0:20",
    description: "Two strangers exchange letters at golden hour, discovering an unexpected connection.",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=280&fit=crop",
    year: 2023, rating: 8.4
  },
  {
    id: "sf10", title: "Rain Dance", genre: "Romance",
    tags: ["Romantic", "Emotional", "Heartwarming", "Sweet"],
    videoUrl: "https://videos.pexels.com/video-files/2491284/2491284-hd_1920_1080_24fps.mp4",
    duration: "0:18",
    description: "Two lovers share a spontaneous dance in the pouring rain.",
    thumbnail: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=280&fit=crop",
    year: 2022, rating: 8.1
  },
  {
    id: "sf11", title: "First Light", genre: "Romance",
    tags: ["Emotional", "Heartwarming", "Dramatic", "Inspirational"],
    videoUrl: "https://videos.pexels.com/video-files/856974/856974-hd_1920_1080_30fps.mp4",
    duration: "0:22",
    description: "A couple watches their first sunrise together from a mountain top.",
    thumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=280&fit=crop",
    year: 2023, rating: 8.6
  },
  {
    id: "sf12", title: "Coffee for Two", genre: "Romance",
    tags: ["Romantic", "Sweet", "Whimsical", "Heartwarming"],
    videoUrl: "https://videos.pexels.com/video-files/4790441/4790441-uhd_2560_1440_25fps.mp4",
    duration: "0:15",
    description: "Two regulars at a coffee shop finally work up the courage to talk.",
    thumbnail: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=500&h=280&fit=crop",
    year: 2022, rating: 8.5
  },
];

export function getShortsByGenre(genre: string): ShortFilm[] {
  if (genre === "All") return shortFilms;
  return shortFilms.filter(s => s.genre === genre);
}

export function getRecommendedShorts(moods: string[], genres: string[]): ShortFilm[] {
  return shortFilms
    .map(sf => {
      let score = 0;
      sf.tags.forEach(t => { if (moods.includes(t)) score += 2; });
      if (genres.includes(sf.genre)) score += 3;
      return { sf, score };
    })
    .sort((a, b) => b.score - a.score)
    .map(r => r.sf);
}

export const allScenes = movies.flatMap(m => m.scenes);

export const sceneCategories = [
  { name: "Heart-Pounding Action", moods: ["Action", "Intense", "Thrilling", "Epic"] },
  { name: "Tear-Jerking Moments", moods: ["Emotional", "Bittersweet", "Raw"] },
  { name: "Edge-of-Seat Suspense", moods: ["Suspenseful", "Eerie", "Shocking"] },
  { name: "Dark & Gritty", moods: ["Gritty", "Horror", "Dramatic"] },
];

export function getScenesByMood(moods: string[]): Scene[] {
  return allScenes.filter(s => s.mood.some(m => moods.includes(m)));
}

export function getSimilarScenes(scene: Scene): Scene[] {
  return allScenes.filter(s => s.id !== scene.id && s.mood.some(m => scene.mood.includes(m)));
}

export function getMovieById(id: string): Movie | undefined {
  return movies.find(m => m.id === id);
}

export function getShortFilmById(id: string): ShortFilm | undefined {
  return shortFilms.find(sf => sf.id === id);
}

// ========== TRAILERS ==========

export interface TrailerScene {
  startTime: number; // seconds
  endTime: number;
  label: string;
  genres: string[];
  moods: string[];
}

export interface Trailer {
  id: string;
  title: string;
  movie: string;
  origin: "Hollywood" | "Bollywood" | "Korean" | "Spanish" | "Tollywood";
  genres: string[];
  tags: string[];
  youtubeId: string;
  thumbnail: string;
  year: number;
  rating: number;
  description: string;
  duration: string;
  scenes?: TrailerScene[]; // Timestamped scene segments for smart rewind tracking
}

export const trailers: Trailer[] = [
  // === ACTION ===
  {
    id: "t1", title: "The Dark Knight — Chaos Unleashed", movie: "The Dark Knight",
    origin: "Hollywood", genres: ["Action", "Thriller"], tags: ["Intense", "Epic", "Suspenseful", "Gritty"],
    youtubeId: "EXeTwQWrcwY",
    thumbnail: "/backdrops/dark-knight.jpg",
    year: 2008, rating: 9.0, duration: "2:32",
    description: "Batman faces his greatest challenge as the Joker brings chaos to Gotham.",
    scenes: [
      { startTime: 0, endTime: 40, label: "Intro & Setup", genres: ["Drama"], moods: ["Suspenseful"] },
      { startTime: 41, endTime: 90, label: "Action Sequence", genres: ["Action"], moods: ["Intense", "Epic"] },
      { startTime: 91, endTime: 120, label: "Joker Chaos", genres: ["Thriller"], moods: ["Gritty", "Shocking"] },
      { startTime: 121, endTime: 152, label: "Final Confrontation", genres: ["Action", "Drama"], moods: ["Epic", "Intense"] },
    ]
  },
  {
    id: "t2", title: "RRR — Rise Roar Revolt", movie: "RRR",
    origin: "Tollywood", genres: ["Action", "Drama"], tags: ["Epic", "Intense", "Dramatic", "Action"],
    youtubeId: "f_vbAtFSEc0",
    thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&h=280&fit=crop",
    year: 2022, rating: 8.0, duration: "3:20",
    description: "Two legendary revolutionaries forge an epic friendship and wage war against the British Empire.",
    scenes: [
      { startTime: 0, endTime: 60, label: "Brotherhood Intro", genres: ["Drama"], moods: ["Emotional", "Epic"] },
      { startTime: 61, endTime: 120, label: "Training & Action", genres: ["Action"], moods: ["Intense", "Thrilling"] },
      { startTime: 121, endTime: 160, label: "Revolution", genres: ["Action", "Drama"], moods: ["Epic", "Dramatic"] },
      { startTime: 161, endTime: 200, label: "Naatu Naatu Dance", genres: ["Romance", "Comedy"], moods: ["Fun", "Energetic"] },
    ]
  },
  {
    id: "t3", title: "Inception — Dream Heist", movie: "Inception",
    origin: "Hollywood", genres: ["Action", "Sci-Fi", "Thriller"], tags: ["Thrilling", "Epic", "Intense", "Suspenseful"],
    youtubeId: "YoHD9XEInc0",
    thumbnail: "/backdrops/inception.jpg",
    year: 2010, rating: 8.8, duration: "2:28",
    description: "Dom Cobb enters the deepest levels of the subconscious to plant an idea.",
    scenes: [
      { startTime: 0, endTime: 45, label: "Dream Concept", genres: ["Sci-Fi"], moods: ["Suspenseful"] },
      { startTime: 46, endTime: 100, label: "Hallway Fight", genres: ["Action"], moods: ["Intense", "Epic"] },
      { startTime: 101, endTime: 148, label: "Deeper Levels", genres: ["Thriller", "Sci-Fi"], moods: ["Thrilling", "Dramatic"] },
    ]
  },
  {
    id: "t4", title: "KGF Chapter 2 — Rocky's Empire", movie: "KGF: Chapter 2",
    origin: "Tollywood", genres: ["Action", "Drama", "Thriller"], tags: ["Action", "Epic", "Intense", "Gritty"],
    youtubeId: "JKa05nyUmuQ",
    thumbnail: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=500&h=280&fit=crop",
    year: 2022, rating: 8.4, duration: "2:56",
    description: "Rocky takes on the world's most powerful forces as his empire rises and enemies close in."
  },
  {
    id: "t5", title: "Squid Game — Deadly Games", movie: "Squid Game",
    origin: "Korean", genres: ["Action", "Thriller", "Drama"], tags: ["Intense", "Shocking", "Suspenseful", "Horror"],
    youtubeId: "oqxAJKy0ii4",
    thumbnail: "/backdrops/squid-game.jpg",
    year: 2021, rating: 8.0, duration: "2:24",
    description: "Hundreds of contestants risk their lives in deadly children's games for a massive prize."
  },
  {
    id: "t6", title: "John Wick 4 — The Return", movie: "John Wick: Chapter 4",
    origin: "Hollywood", genres: ["Action", "Thriller"], tags: ["Action", "Intense", "Epic", "Gritty"],
    youtubeId: "qEVUtrk8_B4",
    thumbnail: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=500&h=280&fit=crop",
    year: 2023, rating: 7.7, duration: "2:49",
    description: "John Wick takes on his most lethal foes yet as he seeks to earn his freedom."
  },
  {
    id: "t19", title: "Mad Max: Fury Road — Witness Me", movie: "Mad Max: Fury Road",
    origin: "Hollywood", genres: ["Action", "Sci-Fi"], tags: ["Action", "Intense", "Epic", "Gritty"],
    youtubeId: "hEJnMQG9ev8",
    thumbnail: "https://images.unsplash.com/photo-1518676590747-1e3dcf5a0e32?w=500&h=280&fit=crop",
    year: 2015, rating: 8.1, duration: "2:28",
    description: "In a post-apocalyptic wasteland, Max teams up with Furiosa to flee a tyrannical warlord."
  },
  {
    id: "t20", title: "Pathaan — Spy Thriller", movie: "Pathaan",
    origin: "Bollywood", genres: ["Action", "Thriller"], tags: ["Action", "Intense", "Epic", "Thrilling"],
    youtubeId: "vqu4z34wENw",
    thumbnail: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=500&h=280&fit=crop",
    year: 2023, rating: 7.0, duration: "2:50",
    description: "A Indian spy takes on a deadly mercenary with a devastating biological weapon."
  },
  {
    id: "t21", title: "Jawan — The Fighter", movie: "Jawan",
    origin: "Bollywood", genres: ["Action", "Thriller", "Drama"], tags: ["Action", "Epic", "Intense", "Emotional"],
    youtubeId: "k8YiqM0Y-78",
    thumbnail: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=500&h=280&fit=crop",
    year: 2023, rating: 7.1, duration: "2:45",
    description: "A man is driven by a personal vendetta to rectify the wrongs in society."
  },
  {
    id: "t22", title: "Train to Busan — Zombie Express", movie: "Train to Busan",
    origin: "Korean", genres: ["Action", "Horror", "Thriller"], tags: ["Intense", "Horror", "Suspenseful", "Emotional"],
    youtubeId: "pyWuHv2-Abk",
    thumbnail: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=500&h=280&fit=crop",
    year: 2016, rating: 7.6, duration: "2:12",
    description: "A zombie outbreak on a speeding train forces passengers to fight for survival."
  },
  {
    id: "t23", title: "Avengers: Endgame — Whatever It Takes", movie: "Avengers: Endgame",
    origin: "Hollywood", genres: ["Action", "Sci-Fi", "Drama"], tags: ["Epic", "Intense", "Emotional", "Action"],
    youtubeId: "TcMBFSGVi1c",
    thumbnail: "https://images.unsplash.com/photo-1509248961085-879b7tried36?w=500&h=280&fit=crop",
    year: 2019, rating: 8.4, duration: "3:00",
    description: "The Avengers assemble one last time to undo Thanos' destruction and restore the universe."
  },
  {
    id: "t24", title: "Pushpa — The Rise", movie: "Pushpa: The Rise",
    origin: "Tollywood", genres: ["Action", "Drama", "Romance"], tags: ["Action", "Intense", "Gritty", "Romantic"],
    youtubeId: "Q1NKMPhP8PY",
    thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&h=280&fit=crop",
    year: 2021, rating: 7.6, duration: "2:50",
    description: "A laborer rises through the ranks of the red sandalwood smuggling syndicate, finding love along the way.",
    scenes: [
      { startTime: 0, endTime: 30, label: "Intro - Forest Life", genres: ["Drama"], moods: ["Gritty", "Intense"] },
      { startTime: 31, endTime: 60, label: "Smuggling Action", genres: ["Action"], moods: ["Action", "Intense", "Thrilling"] },
      { startTime: 61, endTime: 100, label: "Pushpa & Srivalli Romance", genres: ["Romance"], moods: ["Romantic", "Sweet", "Emotional"] },
      { startTime: 101, endTime: 130, label: "More Romance - Srivalli Song", genres: ["Romance"], moods: ["Romantic", "Heartwarming"] },
      { startTime: 131, endTime: 170, label: "Final Action Climax", genres: ["Action"], moods: ["Intense", "Epic", "Gritty"] },
    ]
  },
  
  // === NEW ACTION TRAILERS ===
  {
    id: "t39", title: "Baahubali 2 — War for the Throne", movie: "Baahubali 2: The Conclusion",
    origin: "Tollywood", genres: ["Action", "Drama", "Romance"], tags: ["Epic", "Action", "Romantic", "Emotional"],
    youtubeId: "qD-6d8Wo3do",
    thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&h=280&fit=crop",
    year: 2017, rating: 8.2, duration: "2:45",
    description: "Baahubali fights for love and kingdom in the epic conclusion.",
    scenes: [
      { startTime: 0, endTime: 50, label: "Kingdom Intro", genres: ["Drama"], moods: ["Epic", "Dramatic"] },
      { startTime: 51, endTime: 90, label: "Devasena Romance", genres: ["Romance"], moods: ["Romantic", "Sweet", "Heartwarming"] },
      { startTime: 91, endTime: 130, label: "War Scenes", genres: ["Action"], moods: ["Epic", "Intense", "Action"] },
      { startTime: 131, endTime: 165, label: "Final Battle", genres: ["Action"], moods: ["Intense", "Epic"] },
    ]
  },
  {
    id: "t40", title: "Animal — Raw & Unfiltered", movie: "Animal",
    origin: "Bollywood", genres: ["Action", "Drama", "Thriller"], tags: ["Intense", "Gritty", "Emotional", "Violent"],
    youtubeId: "8FkLRUJj-o0",
    thumbnail: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=500&h=280&fit=crop",
    year: 2023, rating: 6.2, duration: "2:55",
    description: "A son's love for his father turns into a violent obsession."
  },
  {
    id: "t41", title: "Top Gun: Maverick — Feel the Need", movie: "Top Gun: Maverick",
    origin: "Hollywood", genres: ["Action", "Drama"], tags: ["Action", "Thrilling", "Emotional", "Epic"],
    youtubeId: "giXco2jaZ_4",
    thumbnail: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=500&h=280&fit=crop",
    year: 2022, rating: 8.3, duration: "2:30",
    description: "Maverick returns to train Top Gun graduates for an impossible mission."
  },

  // === COMEDY ===
  {
    id: "t7", title: "The Grand Budapest Hotel", movie: "The Grand Budapest Hotel",
    origin: "Hollywood", genres: ["Comedy", "Drama"], tags: ["Funny", "Whimsical", "Creative", "Heartwarming"],
    youtubeId: "1Fg5iWmQjwk",
    thumbnail: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500&h=280&fit=crop",
    year: 2014, rating: 8.1, duration: "2:25",
    description: "A legendary hotel concierge and his protégé go on a wild adventure."
  },
  {
    id: "t8", title: "3 Idiots — All Izz Well", movie: "3 Idiots",
    origin: "Bollywood", genres: ["Comedy", "Drama"], tags: ["Funny", "Heartwarming", "Inspirational", "Emotional"],
    youtubeId: "K0eDlFX9GMc",
    thumbnail: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=500&h=280&fit=crop",
    year: 2009, rating: 8.4, duration: "2:40",
    description: "Two friends search for their long-lost pal. They recall their college days of fun and learning."
  },
  {
    id: "t9", title: "The Hangover — What Happened?", movie: "The Hangover",
    origin: "Hollywood", genres: ["Comedy"], tags: ["Funny", "Absurd", "Energetic", "Satirical"],
    youtubeId: "tcdUhdOlz9M",
    thumbnail: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=280&fit=crop",
    year: 2009, rating: 7.7, duration: "2:31",
    description: "Three groomsmen lose the groom during a wild Las Vegas bachelor party."
  },
  {
    id: "t10", title: "Hera Pheri — Scheme Masters", movie: "Hera Pheri",
    origin: "Bollywood", genres: ["Comedy"], tags: ["Funny", "Absurd", "Satirical", "Creative"],
    youtubeId: "VWkjjRejKgs",
    thumbnail: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&h=280&fit=crop",
    year: 2000, rating: 8.2, duration: "2:15",
    description: "Three broke men get tangled up in a kidnapping scheme that spirals into pure comedy gold."
  },
  {
    id: "t11", title: "Parasite — The Plan", movie: "Parasite",
    origin: "Korean", genres: ["Comedy", "Thriller", "Drama"], tags: ["Dark Comedy", "Satirical", "Suspenseful", "Dramatic"],
    youtubeId: "5xH0HfJHsaY",
    thumbnail: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=500&h=280&fit=crop",
    year: 2019, rating: 8.5, duration: "2:16",
    description: "A poor family schemes their way into working for a wealthy household."
  },
  {
    id: "t12", title: "Andhadhun — Blind Turns", movie: "Andhadhun",
    origin: "Bollywood", genres: ["Comedy", "Thriller"], tags: ["Dark Comedy", "Suspenseful", "Shocking", "Creative"],
    youtubeId: "2iVYI99VGaw",
    thumbnail: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=500&h=280&fit=crop",
    year: 2018, rating: 8.3, duration: "2:18",
    description: "A piano player who pretends to be blind becomes witness to a murder."
  },
  {
    id: "t25", title: "Superbad — One Wild Night", movie: "Superbad",
    origin: "Hollywood", genres: ["Comedy"], tags: ["Funny", "Absurd", "Energetic", "Heartwarming"],
    youtubeId: "4eaZ_48ZYog",
    thumbnail: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=280&fit=crop",
    year: 2007, rating: 7.6, duration: "2:30",
    description: "Two co-dependent high school seniors try to score alcohol for a party on their last day before graduation."
  },
  {
    id: "t26", title: "PK — The Alien Question", movie: "PK",
    origin: "Bollywood", genres: ["Comedy", "Drama", "Sci-Fi"], tags: ["Funny", "Heartwarming", "Satirical", "Inspirational"],
    youtubeId: "82ZEGEgkEHQ",
    thumbnail: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=500&h=280&fit=crop",
    year: 2014, rating: 8.1, duration: "2:35",
    description: "An alien on Earth questions religious dogmas and conventions with innocent curiosity."
  },
  {
    id: "t27", title: "Extreme Job — Chicken Cops", movie: "Extreme Job",
    origin: "Korean", genres: ["Comedy", "Action"], tags: ["Funny", "Absurd", "Action", "Energetic"],
    youtubeId: "BChZi-2QAt4",
    thumbnail: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=500&h=280&fit=crop",
    year: 2019, rating: 7.9, duration: "2:10",
    description: "A narcotics squad goes undercover running a fried chicken restaurant opposite a drug den."
  },
  {
    id: "t28", title: "Golmaal — Fun Unlimited", movie: "Golmaal: Fun Unlimited",
    origin: "Bollywood", genres: ["Comedy"], tags: ["Funny", "Absurd", "Energetic", "Creative"],
    youtubeId: "A1-PEkuuWi8",
    thumbnail: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=500&h=280&fit=crop",
    year: 2006, rating: 7.2, duration: "2:20",
    description: "Four good-for-nothing guys con a blind couple and move into their house."
  },

  // === ROMANCE ===
  {
    id: "t13", title: "La La Land — City of Stars", movie: "La La Land",
    origin: "Hollywood", genres: ["Romance", "Drama"], tags: ["Romantic", "Emotional", "Heartwarming", "Artistic"],
    youtubeId: "0pdqf4P9MB8",
    thumbnail: "https://images.unsplash.com/photo-1518676590747-1e3dcf5a0e32?w=500&h=280&fit=crop",
    year: 2016, rating: 8.0, duration: "2:32",
    description: "A jazz musician and an aspiring actress fall in love while chasing their dreams in LA.",
    scenes: [
      { startTime: 0, endTime: 60, label: "Meet Cute", genres: ["Romance"], moods: ["Romantic", "Sweet"] },
      { startTime: 61, endTime: 100, label: "Falling in Love", genres: ["Romance"], moods: ["Romantic", "Heartwarming", "Emotional"] },
      { startTime: 101, endTime: 152, label: "Dreams & Sacrifice", genres: ["Drama"], moods: ["Emotional", "Dramatic"] },
    ]
  },
  {
    id: "t14", title: "Dilwale Dulhania Le Jayenge", movie: "DDLJ",
    origin: "Bollywood", genres: ["Romance", "Comedy", "Drama"], tags: ["Romantic", "Heartwarming", "Emotional", "Sweet"],
    youtubeId: "KReMOiZce_0",
    thumbnail: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=280&fit=crop",
    year: 1995, rating: 8.1, duration: "3:05",
    description: "A young man tries to win the heart of his love while her father tries to get her married to someone else.",
    scenes: [
      { startTime: 0, endTime: 45, label: "Europe Trip", genres: ["Comedy", "Romance"], moods: ["Funny", "Sweet"] },
      { startTime: 46, endTime: 100, label: "Falling in Love", genres: ["Romance"], moods: ["Romantic", "Heartwarming"] },
      { startTime: 101, endTime: 150, label: "Family Drama", genres: ["Drama"], moods: ["Emotional", "Dramatic"] },
      { startTime: 151, endTime: 185, label: "Train Scene", genres: ["Romance"], moods: ["Romantic", "Epic", "Emotional"] },
    ]
  },
  {
    id: "t15", title: "The Notebook — Summer Love", movie: "The Notebook",
    origin: "Hollywood", genres: ["Romance", "Drama"], tags: ["Romantic", "Emotional", "Dramatic", "Heartwarming"],
    youtubeId: "BjJcYdEMjOc",
    thumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=280&fit=crop",
    year: 2004, rating: 7.8, duration: "2:23",
    description: "A poor young man and a rich young woman fall in love during a magical summer.",
    scenes: [
      { startTime: 0, endTime: 50, label: "Summer Romance", genres: ["Romance"], moods: ["Romantic", "Sweet"] },
      { startTime: 51, endTime: 100, label: "Passionate Love", genres: ["Romance"], moods: ["Romantic", "Heartwarming", "Emotional"] },
      { startTime: 101, endTime: 143, label: "Separation & Return", genres: ["Drama"], moods: ["Emotional", "Dramatic"] },
    ]
  },
  {
    id: "t16", title: "Aashiqui 2 — Heartbreak Melodies", movie: "Aashiqui 2",
    origin: "Bollywood", genres: ["Romance", "Drama"], tags: ["Romantic", "Emotional", "Dramatic", "Inspirational"],
    youtubeId: "rI3FMmmxYmU",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=280&fit=crop",
    year: 2013, rating: 7.5, duration: "2:45",
    description: "A fading superstar helps a young singer rise to fame, but their love story takes a tragic turn.",
    scenes: [
      { startTime: 0, endTime: 45, label: "Discovery", genres: ["Drama"], moods: ["Inspirational"] },
      { startTime: 46, endTime: 100, label: "Love & Music", genres: ["Romance"], moods: ["Romantic", "Heartwarming", "Emotional"] },
      { startTime: 101, endTime: 165, label: "Tragic Downfall", genres: ["Drama"], moods: ["Emotional", "Dramatic", "Intense"] },
    ]
  },
  {
    id: "t17", title: "Titanic — Unsinkable Love", movie: "Titanic",
    origin: "Hollywood", genres: ["Romance", "Drama", "Action"], tags: ["Romantic", "Dramatic", "Epic", "Emotional"],
    youtubeId: "kVrqfYjkTdQ",
    thumbnail: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&h=280&fit=crop",
    year: 1997, rating: 7.9, duration: "3:14",
    description: "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the ill-fated R.M.S. Titanic."
  },
  {
    id: "t18", title: "Money Heist — Love & Chaos", movie: "Money Heist",
    origin: "Spanish", genres: ["Romance", "Thriller", "Action"], tags: ["Romantic", "Suspenseful", "Intense", "Dramatic"],
    youtubeId: "_InqQJRqGW4",
    thumbnail: "/backdrops/money-heist.jpg",
    year: 2017, rating: 8.2, duration: "2:10",
    description: "Amid the most daring heist in history, love blooms in the most unexpected places."
  },
  {
    id: "t29", title: "Yeh Jawaani Hai Deewani — Live Free", movie: "Yeh Jawaani Hai Deewani",
    origin: "Bollywood", genres: ["Romance", "Comedy", "Drama"], tags: ["Romantic", "Funny", "Heartwarming", "Emotional"],
    youtubeId: "Rbp2XFDiU08",
    thumbnail: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=280&fit=crop",
    year: 2013, rating: 7.2, duration: "2:55",
    description: "A free-spirited traveler and a shy medical student discover love during a trek in the mountains.",
    scenes: [
      { startTime: 0, endTime: 50, label: "Manali Trip", genres: ["Comedy", "Romance"], moods: ["Funny", "Sweet"] },
      { startTime: 51, endTime: 100, label: "Growing Feelings", genres: ["Romance"], moods: ["Romantic", "Heartwarming"] },
      { startTime: 101, endTime: 175, label: "Reunion & Love", genres: ["Romance", "Drama"], moods: ["Emotional", "Romantic"] },
    ]
  },
  {
    id: "t30", title: "A Star is Born — Shallow Love", movie: "A Star is Born",
    origin: "Hollywood", genres: ["Romance", "Drama"], tags: ["Romantic", "Emotional", "Dramatic", "Artistic"],
    youtubeId: "nSbzyEJ8X9E",
    thumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=280&fit=crop",
    year: 2018, rating: 7.6, duration: "2:45",
    description: "A musician discovers and falls in love with a young singer, but personal demons threaten to unravel their romance."
  },
  {
    id: "t31", title: "My Sassy Girl — Love Unpredictable", movie: "My Sassy Girl",
    origin: "Korean", genres: ["Romance", "Comedy"], tags: ["Romantic", "Funny", "Sweet", "Heartwarming"],
    youtubeId: "o3ZFC45_jTw",
    thumbnail: "https://images.unsplash.com/photo-1518676590747-1e3dcf5a0e32?w=500&h=280&fit=crop",
    year: 2001, rating: 8.0, duration: "2:15",
    description: "A young man falls for a beautiful but unpredictable girl who makes his life hilariously chaotic."
  },
  // === NEW ROMANCE TRAILERS ===
  {
    id: "t42", title: "Kabir Singh — Obsessive Love", movie: "Kabir Singh",
    origin: "Bollywood", genres: ["Romance", "Drama"], tags: ["Romantic", "Intense", "Emotional", "Dramatic"],
    youtubeId: "RiANSSgCuJk",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=280&fit=crop",
    year: 2019, rating: 7.1, duration: "2:50",
    description: "A brilliant surgeon descends into destructive behavior after his ex-girlfriend marries someone else.",
    scenes: [
      { startTime: 0, endTime: 40, label: "College Love", genres: ["Romance"], moods: ["Romantic", "Sweet"] },
      { startTime: 41, endTime: 90, label: "Passionate Moments", genres: ["Romance"], moods: ["Romantic", "Intense", "Emotional"] },
      { startTime: 91, endTime: 170, label: "Heartbreak & Rage", genres: ["Drama"], moods: ["Intense", "Dramatic", "Emotional"] },
    ]
  },
  {
    id: "t43", title: "Pride & Prejudice — Mr. Darcy", movie: "Pride & Prejudice",
    origin: "Hollywood", genres: ["Romance", "Drama"], tags: ["Romantic", "Elegant", "Emotional", "Sweet"],
    youtubeId: "Ur_GSEQJMBE",
    thumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=280&fit=crop",
    year: 2005, rating: 7.8, duration: "2:20",
    description: "Elizabeth Bennet's prejudice and Mr. Darcy's pride stand in the way of their love."
  },
  {
    id: "t44", title: "Kal Ho Naa Ho — Live Today", movie: "Kal Ho Naa Ho",
    origin: "Bollywood", genres: ["Romance", "Comedy", "Drama"], tags: ["Romantic", "Emotional", "Heartwarming", "Sweet"],
    youtubeId: "tVMAQAsjsOU",
    thumbnail: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=280&fit=crop",
    year: 2003, rating: 7.9, duration: "2:40",
    description: "An optimistic man teaches a pessimistic woman to love life, while hiding his own secret."
  },
  {
    id: "t45", title: "Crazy Rich Asians — Love & Money", movie: "Crazy Rich Asians",
    origin: "Hollywood", genres: ["Romance", "Comedy"], tags: ["Romantic", "Funny", "Sweet", "Heartwarming"],
    youtubeId: "ZQ-YX-5bAs0",
    thumbnail: "https://images.unsplash.com/photo-1518676590747-1e3dcf5a0e32?w=500&h=280&fit=crop",
    year: 2018, rating: 6.9, duration: "2:28",
    description: "A woman discovers her boyfriend's family is extraordinarily wealthy when she meets them in Singapore."
  },
  {
    id: "t46", title: "500 Days of Summer — Not a Love Story", movie: "500 Days of Summer",
    origin: "Hollywood", genres: ["Romance", "Comedy", "Drama"], tags: ["Romantic", "Emotional", "Whimsical", "Dramatic"],
    youtubeId: "PsD0NpFSADM",
    thumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=280&fit=crop",
    year: 2009, rating: 7.7, duration: "2:15",
    description: "A greeting card writer reflects on his relationship with a woman who doesn't believe in love."
  },
  {
    id: "t47", title: "Rockstar — Heartbreak & Music", movie: "Rockstar",
    origin: "Bollywood", genres: ["Romance", "Drama"], tags: ["Romantic", "Emotional", "Dramatic", "Intense"],
    youtubeId: "BWrqjz7p8d8",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=280&fit=crop",
    year: 2011, rating: 7.7, duration: "2:55",
    description: "A college student transforms into a rockstar after heartbreak shatters his world."
  },
  {
    id: "t48", title: "The Proposal — Fake Engagement", movie: "The Proposal",
    origin: "Hollywood", genres: ["Romance", "Comedy"], tags: ["Funny", "Romantic", "Sweet", "Heartwarming"],
    youtubeId: "aFOmkKASPNA",
    thumbnail: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=280&fit=crop",
    year: 2009, rating: 6.7, duration: "2:18",
    description: "A Canadian executive forces her assistant to marry her to avoid deportation."
  },
  {
    id: "t49", title: "Love Aaj Kal — Then & Now", movie: "Love Aaj Kal",
    origin: "Bollywood", genres: ["Romance", "Drama"], tags: ["Romantic", "Emotional", "Sweet", "Dramatic"],
    youtubeId: "a1J6NSZDEpE",
    thumbnail: "https://images.unsplash.com/photo-1518676590747-1e3dcf5a0e32?w=500&h=280&fit=crop",
    year: 2009, rating: 6.8, duration: "2:45",
    description: "Two love stories unfold across different eras, showing how love changes and stays the same."
  },
  {
    id: "t50", title: "Crash Landing on You — Across Borders", movie: "Crash Landing on You",
    origin: "Korean", genres: ["Romance", "Drama", "Comedy"], tags: ["Romantic", "Emotional", "Sweet", "Heartwarming"],
    youtubeId: "eXMjTXL2Vks",
    thumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=280&fit=crop",
    year: 2019, rating: 8.7, duration: "2:30",
    description: "A South Korean heiress accidentally lands in North Korea and falls for a military officer."
  },
  {
    id: "t51", title: "Eternal Sunshine — Memory of Love", movie: "Eternal Sunshine of the Spotless Mind",
    origin: "Hollywood", genres: ["Romance", "Drama", "Sci-Fi"], tags: ["Romantic", "Emotional", "Dramatic", "Creative"],
    youtubeId: "07-QBnEkgXU",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=280&fit=crop",
    year: 2004, rating: 8.3, duration: "2:25",
    description: "After a painful breakup, a couple undergoes a procedure to erase each other from their memories."
  },
  {
    id: "t52", title: "Raanjhanaa — One-Sided Love", movie: "Raanjhanaa",
    origin: "Bollywood", genres: ["Romance", "Drama"], tags: ["Romantic", "Emotional", "Intense", "Dramatic"],
    youtubeId: "MQknAHlvHE4",
    thumbnail: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=280&fit=crop",
    year: 2013, rating: 7.2, duration: "2:35",
    description: "A small-town boy's obsessive love for a girl leads him through heartbreak and political intrigue."
  },

  // === MORE ROMANCE ===
  {
    id: "t53", title: "Veer-Zaara — Love Across Borders", movie: "Veer-Zaara",
    origin: "Bollywood", genres: ["Romance", "Drama"], tags: ["Romantic", "Emotional", "Epic", "Heartwarming"],
    youtubeId: "OSaVImLnnsw",
    thumbnail: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&h=280&fit=crop",
    year: 2004, rating: 7.8, duration: "2:50",
    description: "An Indian Air Force pilot and a Pakistani woman fight against all odds for their love.",
    scenes: [
      { startTime: 0, endTime: 50, label: "First Meeting", genres: ["Romance"], moods: ["Romantic", "Sweet"] },
      { startTime: 51, endTime: 100, label: "Love Blossoms", genres: ["Romance"], moods: ["Romantic", "Heartwarming", "Emotional"] },
      { startTime: 101, endTime: 170, label: "Separation & Sacrifice", genres: ["Drama"], moods: ["Emotional", "Dramatic", "Epic"] },
    ]
  },
  {
    id: "t54", title: "Before Sunrise — Walking & Talking", movie: "Before Sunrise",
    origin: "Hollywood", genres: ["Romance", "Drama"], tags: ["Romantic", "Sweet", "Artistic", "Emotional"],
    youtubeId: "6MUcuqbGTxc",
    thumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=280&fit=crop",
    year: 1995, rating: 8.1, duration: "2:10",
    description: "Two strangers meet on a train and spend one magical night together in Vienna."
  },
  {
    id: "t55", title: "Dil Chahta Hai — Friendship & Love", movie: "Dil Chahta Hai",
    origin: "Bollywood", genres: ["Romance", "Comedy", "Drama"], tags: ["Romantic", "Funny", "Heartwarming", "Sweet"],
    youtubeId: "D8HoFk3c5fo",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=280&fit=crop",
    year: 2001, rating: 8.1, duration: "2:40",
    description: "Three inseparable friends navigate love and growing up in different ways.",
    scenes: [
      { startTime: 0, endTime: 40, label: "Friendship Vibes", genres: ["Comedy"], moods: ["Funny", "Sweet"] },
      { startTime: 41, endTime: 90, label: "Love Stories Begin", genres: ["Romance"], moods: ["Romantic", "Heartwarming"] },
      { startTime: 91, endTime: 160, label: "Mature Love", genres: ["Romance", "Drama"], moods: ["Emotional", "Romantic"] },
    ]
  },
  {
    id: "t56", title: "10 Things I Hate About You", movie: "10 Things I Hate About You",
    origin: "Hollywood", genres: ["Romance", "Comedy"], tags: ["Funny", "Romantic", "Sweet", "Heartwarming"],
    youtubeId: "m_iKg7nutNY",
    thumbnail: "https://images.unsplash.com/photo-1518676590747-1e3dcf5a0e32?w=500&h=280&fit=crop",
    year: 1999, rating: 7.3, duration: "2:15",
    description: "A high school bad boy is paid to take out the prickly older sister so a guy can date the younger one."
  },
  {
    id: "t57", title: "Rang De Basanti — Revolution & Love", movie: "Rang De Basanti",
    origin: "Bollywood", genres: ["Drama", "Romance", "Action"], tags: ["Emotional", "Inspirational", "Intense", "Romantic"],
    youtubeId: "l-BTOTtcGmk",
    thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&h=280&fit=crop",
    year: 2006, rating: 8.1, duration: "2:55",
    description: "College students re-enact India's freedom struggle for a documentary, sparking their own revolution."
  },
  {
    id: "t58", title: "The Fault in Our Stars — Infinite Love", movie: "The Fault in Our Stars",
    origin: "Hollywood", genres: ["Romance", "Drama"], tags: ["Romantic", "Emotional", "Dramatic", "Heartwarming"],
    youtubeId: "9ItBvH5J6ss",
    thumbnail: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=500&h=280&fit=crop",
    year: 2014, rating: 7.7, duration: "2:30",
    description: "Two cancer-stricken teenagers find love and meaning on a trip to Amsterdam."
  },
  {
    id: "t59", title: "Barfi! — Silent Love", movie: "Barfi!",
    origin: "Bollywood", genres: ["Romance", "Comedy", "Drama"], tags: ["Romantic", "Heartwarming", "Sweet", "Emotional"],
    youtubeId: "yZxrao3zou4",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=280&fit=crop",
    year: 2012, rating: 8.1, duration: "2:45",
    description: "A deaf-mute man's joyful spirit wins the hearts of two women in this charming love triangle.",
    scenes: [
      { startTime: 0, endTime: 50, label: "Barfi's World", genres: ["Comedy"], moods: ["Funny", "Sweet", "Heartwarming"] },
      { startTime: 51, endTime: 100, label: "First Love", genres: ["Romance"], moods: ["Romantic", "Sweet"] },
      { startTime: 101, endTime: 165, label: "True Love Revealed", genres: ["Romance", "Drama"], moods: ["Emotional", "Romantic", "Heartwarming"] },
    ]
  },

  // === THRILLER / HORROR ===
  {
    id: "t32", title: "Shutter Island — Mind Games", movie: "Shutter Island",
    origin: "Hollywood", genres: ["Thriller", "Drama"], tags: ["Suspenseful", "Intense", "Shocking", "Dramatic"],
    youtubeId: "5iaYLCiq5RM",
    thumbnail: "https://images.unsplash.com/photo-1509248961085-879b7tried36?w=500&h=280&fit=crop",
    year: 2010, rating: 8.2, duration: "2:30",
    description: "A U.S. Marshal investigates a psychiatric facility on an island after a patient goes missing."
  },
  {
    id: "t33", title: "Drishyam — Perfect Crime", movie: "Drishyam",
    origin: "Bollywood", genres: ["Thriller", "Drama"], tags: ["Suspenseful", "Intense", "Dramatic", "Gritty"],
    youtubeId: "ODhU_DCVXEI",
    thumbnail: "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=500&h=280&fit=crop",
    year: 2015, rating: 8.2, duration: "2:35",
    description: "A family man goes to extraordinary lengths to protect his family after an accidental crime."
  },
  {
    id: "t34", title: "Oldboy — 15 Years of Revenge", movie: "Oldboy",
    origin: "Korean", genres: ["Thriller", "Action", "Drama"], tags: ["Intense", "Shocking", "Gritty", "Dramatic"],
    youtubeId: "2HkjrJ6IK5E",
    thumbnail: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=500&h=280&fit=crop",
    year: 2003, rating: 8.4, duration: "2:20",
    description: "After being imprisoned for 15 years, a man is released and seeks vengeance on his captor."
  },
  {
    id: "t35", title: "Get Out — Sunken Place", movie: "Get Out",
    origin: "Hollywood", genres: ["Thriller", "Horror"], tags: ["Horror", "Suspenseful", "Shocking", "Satirical"],
    youtubeId: "DzfpyUB60YY",
    thumbnail: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=280&fit=crop",
    year: 2017, rating: 7.7, duration: "2:24",
    description: "A young man visits his girlfriend's family estate and uncovers a deeply disturbing secret."
  },

  // === SCI-FI ===
  {
    id: "t36", title: "Interstellar — Beyond the Stars", movie: "Interstellar",
    origin: "Hollywood", genres: ["Sci-Fi", "Drama"], tags: ["Epic", "Emotional", "Intense", "Dramatic"],
    youtubeId: "zSWdZVtXT7E",
    thumbnail: "/backdrops/interstellar.jpg",
    year: 2014, rating: 8.7, duration: "2:49",
    description: "A team of explorers travels through a wormhole in space to ensure humanity's survival."
  },
  {
    id: "t37", title: "The Matrix — Wake Up Neo", movie: "The Matrix",
    origin: "Hollywood", genres: ["Sci-Fi", "Action"], tags: ["Epic", "Action", "Intense", "Thrilling"],
    youtubeId: "vKQi3bBA1y8",
    thumbnail: "https://images.unsplash.com/photo-1535016120720-40c646be5580?w=500&h=280&fit=crop",
    year: 1999, rating: 8.7, duration: "2:30",
    description: "A computer hacker discovers that reality as he knows it is a simulation controlled by machines."
  },
  {
    id: "t38", title: "Blade Runner 2049 — More Human", movie: "Blade Runner 2049",
    origin: "Hollywood", genres: ["Sci-Fi", "Thriller", "Drama"], tags: ["Suspenseful", "Dramatic", "Epic", "Artistic"],
    youtubeId: "gCcx85zbxz4",
    thumbnail: "https://images.unsplash.com/photo-1542204165-65bf26472b9b?w=500&h=280&fit=crop",
    year: 2017, rating: 8.0, duration: "2:44",
    description: "A blade runner discovers a long-buried secret that could plunge society into chaos."
  },
];

export function getTrailersByGenre(genre: string): Trailer[] {
  if (genre === "All") return trailers;
  return trailers.filter(t => t.genres.includes(genre));
}

export function getTrailersByOrigin(origin: string): Trailer[] {
  if (origin === "All") return trailers;
  return trailers.filter(t => t.origin === origin);
}

export function getRecommendedTrailers(moods: string[], genres: string[]): Trailer[] {
  const stored = localStorage.getItem('cineflex_analytics');
  const analytics = stored ? JSON.parse(stored) : { genrePreferences: {}, moodPreferences: {} };
  const genreWeights: Record<string, number> = analytics.genrePreferences || {};
  const moodWeights: Record<string, number> = analytics.moodPreferences || {};
  
  // Find the dominant genre — no caps, raw accumulated weight drives everything
  const topGenre = Object.entries(genreWeights).sort(([,a],[,b]) => b - a)[0];
  const topGenreWeight = topGenre ? topGenre[1] : 0;
  const topMood = Object.entries(moodWeights).sort(([,a],[,b]) => b - a)[0];
  const topMoodWeight = topMood ? topMood[1] : 0;

  return trailers
    .map(t => {
      let score = 0;
      
      // RAW genre weight scoring — no caps! If Romance has +40, each Romance trailer gets +40
      t.genres.forEach(g => {
        const weight = genreWeights[g] || 0;
        score += weight; // Full accumulated weight
        if (genres.includes(g)) score += 5; // Extra if in top-3 genres
      });
      
      // RAW mood weight scoring — no caps
      t.tags.forEach(tag => {
        const weight = moodWeights[tag] || 0;
        score += Math.floor(weight * 0.7); // Moods contribute at 70% of genres
        if (moods.includes(tag)) score += 3;
      });
      
      // Primary genre match bonus — if a trailer's FIRST genre matches top preference, big bonus
      if (topGenreWeight > 10 && t.genres[0] === topGenre?.[0]) {
        score += Math.floor(topGenreWeight * 0.5); // 50% extra for primary genre match
      }
      
      // Scene diversity bonus — trailers with scene data get slight preference (better tracking)
      if (t.scenes && t.scenes.length > 0) score += 3;
      
      // Small rating tiebreaker
      score += Math.round(t.rating);
      
      return { t, score };
    })
    .sort((a, b) => b.score - a.score)
    .map(r => r.t);
}
