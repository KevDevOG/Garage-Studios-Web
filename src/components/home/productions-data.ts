// Producciones de Spotify que se muestran en la portada (mismos enlaces que
// la versión anterior de la web). Un único reproductor: se monta al pulsar.

export interface SpotifyEntry {
  id: string;
  label: string;
  embedUrl: string;
  spotifyUrl: string;
}

export const SPOTIFY_ENTRIES: SpotifyEntry[] = [
  {
    id: "playlist",
    label: "Playlist oficial «Garage Studios»",
    embedUrl: "https://open.spotify.com/embed/playlist/5gB03TgjLxXAeJLnPxfUTt?theme=0",
    spotifyUrl: "https://open.spotify.com/playlist/5gB03TgjLxXAeJLnPxfUTt",
  },
  {
    id: "soba",
    label: "Soba",
    embedUrl: "https://open.spotify.com/embed/artist/4Ty0CXvHd3xj2Aul7SZGOX?theme=0",
    spotifyUrl: "https://open.spotify.com/intl-es/artist/4Ty0CXvHd3xj2Aul7SZGOX",
  },
  {
    id: "lejii",
    label: "Lejii",
    embedUrl: "https://open.spotify.com/embed/artist/69EhaiOgupBVTheEn3hiZy?theme=0",
    spotifyUrl: "https://open.spotify.com/intl-es/artist/69EhaiOgupBVTheEn3hiZy",
  },
  {
    id: "alvarodlc",
    label: "AlvaroDLC",
    embedUrl: "https://open.spotify.com/embed/artist/7bhcIAOroiXKvLlfbMZVTz?theme=0",
    spotifyUrl: "https://open.spotify.com/intl-es/artist/7bhcIAOroiXKvLlfbMZVTz",
  },
  {
    id: "tayl3r",
    label: "Tayl3r",
    embedUrl: "https://open.spotify.com/embed/artist/2NyttLXvkkLjhP4fRkiJi5?theme=0",
    spotifyUrl: "https://open.spotify.com/intl-es/artist/2NyttLXvkkLjhP4fRkiJi5",
  },
  {
    id: "jozeyy",
    label: "JoZeyy",
    embedUrl: "https://open.spotify.com/embed/artist/0YkoClBB97wTJQcZF8cvCY?theme=0",
    spotifyUrl: "https://open.spotify.com/intl-es/artist/0YkoClBB97wTJQcZF8cvCY",
  },
];
