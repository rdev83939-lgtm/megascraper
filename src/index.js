const { addonBuilder, serveHTTP } = require("stremio-addon-sdk");
const fetch = require("node-fetch");
const express = require("express");
const path = require("path");

const TMDB_API_KEY = "439c478a771f35c05022f9feabcca01c";

// Helper function to convert IMDB ID to TMDB ID
async function imdbToTmdb(imdbId, type) {
  try {
    const url = `https://api.themoviedb.org/3/find/${imdbId}?api_key=${TMDB_API_KEY}&external_source=imdb_id`;
    const response = await fetch(url);
    const data = await response.json();

    // TMDB returns different keys for movies and TV shows
    if (
      type === "movie" &&
      data.movie_results &&
      data.movie_results.length > 0
    ) {
      return data.movie_results[0].id.toString();
    } else if (
      type === "series" &&
      data.tv_results &&
      data.tv_results.length > 0
    ) {
      return data.tv_results[0].id.toString();
    }

    return null;
  } catch (error) {
    console.error(`Error converting IMDB ID ${imdbId} to TMDB:`, error.message);
    return null;
  }
}

// Helper to safely load scrapers and ensure Vercel bundles them
const allScrapers = [];
function safeLoad(name, loader) {
  try {
    const module = loader();
    if (module && typeof module.getStreams === "function") {
      allScrapers.push({ name, getStreams: module.getStreams });
    } else {
      console.warn(
        `[WARNING] Scraper ${name} does not export getStreams function. Skipping.`,
      );
    }
  } catch (e) {
    console.error(`[ERROR] Failed to load scraper ${name}: ${e.message}`);
  }
}

// Static requires to ensure bundler detection
safeLoad("4KHDHub", () => require("./scrapers/4khdhub"));
safeLoad("AnimeKai", () => require("./scrapers/animekai"));
safeLoad("Castle", () => require("./scrapers/castle"));
// safeLoad("CineVibe", () => require("./scrapers/cinevibe"));
// safeLoad("DahmerMovies", () => require("./scrapers/dahmermovies"));
// safeLoad("DVDPlay", () => require("./scrapers/dvdplay"));
safeLoad("HDHub4u", () => require("./scrapers/hdhub4u"));
// safeLoad("HDRezka", () => require("./scrapers/hdrezka"));
// safeLoad("MalluMV", () => require("./scrapers/mallumv"));
// safeLoad("Mint", () => require("./scrapers/mint"));
// safeLoad("MovieBox", () => require("./scrapers/moviebox"));
// safeLoad("MovieBox", () => require("./scrapers/moviebox"));
// safeLoad("MoviesMod", () => require("./scrapers/moviesmod"));
// safeLoad("MyFlixer", () => require("./scrapers/myflixer-extractor"));
safeLoad("NetMirror", () => require("./scrapers/netmirror"));
// safeLoad("ShowBox", () => require("./scrapers/showbox"));
safeLoad("StreamFlix", () => require("./scrapers/streamflix"));
// safeLoad("UHDMovies", () => require("./scrapers/uhdmovies"));
// safeLoad("Videasy", () => require("./scrapers/videasy"));
// safeLoad("VidLink", () => require("./scrapers/vidlink"));
// safeLoad("VidNest", () => require("./scrapers/vidnest"));
// safeLoad("VidNest-Anime", () => require("./scrapers/vidnest-anime"));
// safeLoad("VidRock", () => require("./scrapers/vidrock"));
// safeLoad("VidSrc", () => require("./scrapers/vidsrc"));
safeLoad("VixSrc", () => require("./scrapers/vixsrc"));
safeLoad("WebStreamr", () => require("./scrapers/webstreamr"));
// safeLoad("Watch32", () => require("./scrapers/watch32"));
// safeLoad("XPrime", () => require("./scrapers/xprime"));
safeLoad("YFlix", () => require("./scrapers/yflix"));
////////////////new providers
safeLoad("Aniarsiv", () => require("./providers/aniarsiv"));
safeLoad("Animecix", () => require("./providers/animecix"));
safeLoad("Animeler", () => require("./providers/animeler"));
safeLoad("Animetr", () => require("./providers/animetr"));
safeLoad("Animexe", () => require("./providers/animexe"));
safeLoad("Anizm", () => require("./providers/anizm"));
safeLoad("Asyaanimeleri", () => require("./providers/asyaanimeleri"));
safeLoad("Asyadizi", () => require("./providers/asyadizi"));
safeLoad("Asyadizileriizle", () => require("./providers/asyadizileriizle"));
safeLoad("Asyafanatikleri", () => require("./providers/asyafanatikleri"));
safeLoad("Asyafilmizle", () => require("./providers/asyafilmizle"));
safeLoad("Asyamax", () => require("./providers/asyamax"));
safeLoad("Asyawatch", () => require("./providers/asyawatch"));
safeLoad("Atv", () => require("./providers/atv"));
safeLoad("Belgeselx", () => require("./providers/belgeselx"));
safeLoad("Bicaps", () => require("./providers/bicaps"));
safeLoad("Bigbullpremium", () => require("./providers/bigbullpremium"));
safeLoad("Birasyadizi", () => require("./providers/birasyadizi"));
safeLoad("Buzfilmizle3", () => require("./providers/buzfilmizle3"));
safeLoad("Canlidizi", () => require("./providers/canlidizi"));
safeLoad("Canlitv-spor", () => require("./providers/canlitv-spor"));
safeLoad("Cizgimax", () => require("./providers/cizgimax"));
safeLoad("Cizgisite", () => require("./providers/cizgisite"));
safeLoad("Ddizi", () => require("./providers/ddizi"));
safeLoad("Ddizibox", () => require("./providers/ddizibox"));
safeLoad("Ddizimag", () => require("./providers/ddizimag"));
safeLoad("Diziabi", () => require("./providers/diziabi"));
safeLoad("Diziasia", () => require("./providers/diziasia"));
safeLoad("Dizibaba", () => require("./providers/dizibaba"));
safeLoad("Dizibak", () => require("./providers/dizibak"));
safeLoad("Dizibal", () => require("./providers/dizibal"));
safeLoad("Dizibol", () => require("./providers/dizibol"));
safeLoad("Dizibox", () => require("./providers/dizibox"));
safeLoad("Diziboxizle", () => require("./providers/diziboxizle"));
safeLoad("Dizican", () => require("./providers/dizican"));
safeLoad("Dizicehennemi", () => require("./providers/dizicehennemi"));
safeLoad("Dizidad", () => require("./providers/dizidad"));
safeLoad("Dizifilmizle", () => require("./providers/dizifilmizle"));
safeLoad("Dizifon", () => require("./providers/dizifon"));
safeLoad("Dizigecesi", () => require("./providers/dizigecesi"));
safeLoad("Dizigom", () => require("./providers/dizigom"));
safeLoad("Diziizle", () => require("./providers/diziizle"));
safeLoad("Dizikorea3", () => require("./providers/dizikorea3"));
safeLoad("Dizikutusu", () => require("./providers/dizikutusu"));
safeLoad("Dizilab", () => require("./providers/dizilab"));
safeLoad("Dizilife", () => require("./providers/dizilife"));
safeLoad("Dizilla", () => require("./providers/dizilla"));
safeLoad("Dizimanya", () => require("./providers/dizimanya"));
safeLoad("Dizimom", () => require("./providers/dizimom"));
safeLoad("Dizipal", () => require("./providers/dizipal"));
safeLoad("Dizipod", () => require("./providers/dizipod"));
safeLoad("Dizirella", () => require("./providers/dizirella"));
safeLoad("Diziroll", () => require("./providers/diziroll"));
safeLoad("Dizisol", () => require("./providers/dizisol"));
safeLoad("Dizist", () => require("./providers/dizist"));
safeLoad("Diziwatch", () => require("./providers/diziwatch"));
safeLoad("Diziyou", () => require("./providers/diziyou"));
safeLoad("Dmax", () => require("./providers/dmax"));
safeLoad("Dramadizilerim", () => require("./providers/dramadizilerim"));
safeLoad("Dramadunyam", () => require("./providers/dramadunyam"));
safeLoad("Dramavakti", () => require("./providers/dramavakti"));
safeLoad("Filmburada", () => require("./providers/filmburada"));
safeLoad("Filmcibaba", () => require("./providers/filmcibaba"));
safeLoad("Filmdozu", () => require("./providers/filmdozu"));
safeLoad("Filmekseni", () => require("./providers/filmekseni"));
safeLoad("Filmgecesi", () => require("./providers/filmgecesi"));
safeLoad("Filmifullizle", () => require("./providers/filmifullizle"));
safeLoad("Filmizle", () => require("./providers/filmizle"));
safeLoad("Filmizlech", () => require("./providers/filmizlech"));
safeLoad("Filmizlehell", () => require("./providers/filmizlehell"));
safeLoad("Filmizyon", () => require("./providers/filmizyon"));
safeLoad("Filmkovasi", () => require("./providers/filmkovasi"));
safeLoad("Filmmakinesi", () => require("./providers/filmmakinesi"));
safeLoad("Filmmirasim", () => require("./providers/filmmirasim"));
safeLoad("Filmmodu", () => require("./providers/filmmodu"));
safeLoad("Fullhdfilm", () => require("./providers/fullhdfilm"));
safeLoad("Fullhdfilmizlesene", () => require("./providers/fullhdfilmizlesene"));
safeLoad("Hdfilmcehennemi", () => require("./providers/hdfilmcehennemi"));
safeLoad("Hdfilmcehennemi2", () => require("./providers/hdfilmcehennemi2"));
safeLoad("Hdfilmdelisi", () => require("./providers/hdfilmdelisi"));
safeLoad("Hdfilmdiziizle", () => require("./providers/hdfilmdiziizle"));
safeLoad("Hdfilmizle", () => require("./providers/hdfilmizle"));
safeLoad("Hdfilmizlebest", () => require("./providers/hdfilmizlebest"));
safeLoad("Hdkore", () => require("./providers/hdkore"));
safeLoad("Inattvdizi", () => require("./providers/inattvdizi"));
safeLoad("Inattvfilmler", () => require("./providers/inattvfilmler"));
safeLoad("Izle7", () => require("./providers/izle7"));
safeLoad("Izlefilm", () => require("./providers/izlefilm"));
safeLoad("Jetfilmizle", () => require("./providers/jetfilmizle"));
safeLoad("Kanald", () => require("./providers/kanald"));
safeLoad("Koreanturk", () => require("./providers/koreanturk"));
safeLoad("Kralfilmizle", () => require("./providers/kralfilmizle"));
safeLoad("Kultfilmler", () => require("./providers/kultfilmler"));
safeLoad("Liderfilm", () => require("./providers/liderfilm"));
safeLoad("Lovefilm", () => require("./providers/lovefilm"));
safeLoad("Minidiziizle", () => require("./providers/minidiziizle"));
safeLoad("Minikacocuk", () => require("./providers/minikacocuk"));
safeLoad("Minikago", () => require("./providers/minikago"));
safeLoad("Netfilmizle", () => require("./providers/netfilmizle"));
safeLoad("Nowtv", () => require("./providers/nowtv"));
safeLoad("Onepacetr", () => require("./providers/onepacetr"));
safeLoad("Onlinedizi", () => require("./providers/onlinedizi"));
safeLoad("Onlinefilmizle", () => require("./providers/onlinefilmizle"));
safeLoad("Openanime", () => require("./providers/openanime"));
safeLoad("P720pizle", () => require("./providers/p720pizle"));
safeLoad("Puhutv", () => require("./providers/puhutv"));
safeLoad("Rectv", () => require("./providers/rectv"));
safeLoad("Roketdizi", () => require("./providers/roketdizi"));
safeLoad("Seicode", () => require("./providers/seicode"));
safeLoad("Selcukflix", () => require("./providers/selcukflix"));
safeLoad("Setfilmizle", () => require("./providers/setfilmizle"));
safeLoad("Sezonlukdizi", () => require("./providers/sezonlukdizi"));
safeLoad("Shortizle", () => require("./providers/shortizle"));
safeLoad("Showtv", () => require("./providers/showtv"));
safeLoad("Sinemacx", () => require("./providers/sinemacx"));
safeLoad("Sinemaizle", () => require("./providers/sinemaizle"));
safeLoad("Sinemakolik", () => require("./providers/sinemakolik"));
safeLoad("Sinemetrik", () => require("./providers/sinemetrik"));
safeLoad("Sinezy", () => require("./providers/sinezy"));
safeLoad("Sonanime", () => require("./providers/sonanime"));
safeLoad("Startv", () => require("./providers/startv"));
safeLoad("Tlctr", () => require("./providers/tlctr"));
safeLoad("Toruko", () => require("./providers/toruko"));
safeLoad("Trdiziizle", () => require("./providers/trdiziizle"));
safeLoad("Trt1", () => require("./providers/trt1"));
safeLoad("Turkanimetv", () => require("./providers/turkanimetv"));
safeLoad("Turkcecizgi", () => require("./providers/turkcecizgi"));
safeLoad("Turkcedizi", () => require("./providers/turkcedizi"));
safeLoad("Tv2", () => require("./providers/tv2"));
safeLoad("Tv8", () => require("./providers/tv8"));
safeLoad("Tvdiziler", () => require("./providers/tvdiziler"));
safeLoad("Ultrafilmizle", () => require("./providers/ultrafilmizle"));
safeLoad("Venusfilmizle", () => require("./providers/venusfilmizle"));
safeLoad("Webdramaturkey2", () => require("./providers/webdramaturkey2"));
safeLoad("Webfilmizle", () => require("./providers/webfilmizle"));
safeLoad("Weboo", () => require("./providers/weboo"));
safeLoad("Webteizle", () => require("./providers/webteizle"));
safeLoad("Yabancidizi", () => require("./providers/yabancidizi"));
safeLoad("Yerlidiziler", () => require("./providers/yerlidiziler"));
safeLoad("Yesilcamtv", () => require("./providers/yesilcamtv"));
safeLoad("Youtubedizifilm", () => require("./providers/youtubedizifilm"));
safeLoad("Zdizi", () => require("./providers/zdizi"));
safeLoad("Zipfilmizle", () => require("./providers/zipfilmizle"));
```[cite: 2]

*(Tip: If your file is inside `src/index.js`, the relative path from `src/` to `src/providers/` is `./providers/...` rather than `./src/providers/...`.)*
////////////////
// List of available scrapers (derived from loaded ones)
const scrapersList = allScrapers.map((s) => ({ name: s.name }));

console.log(`Loaded ${allScrapers.length} scrapers successfully.`);

// Helper function to parse configuration from URL
function parseConfig(configString) {
  if (!configString || configString === "configure") {
    return null;
  }

  try {
    const decoded = Buffer.from(configString, "base64").toString("utf-8");
    return JSON.parse(decoded);
  } catch (e) {
    console.error("Invalid configuration:", e.message);
    return null;
  }
}

// Create the stream handler function
async function handleStream(scrapers, type, id) {
  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log(" INCOMING STREAM REQUEST");
  console.log(`   Type: ${type}`);
  console.log(`   ID: ${id}`);
  console.log(`   Timestamp: ${new Date().toISOString()}`);
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  // Stremio ID format: imdbId:season:episode (for series) or just imdbId (for movies)
  const parts = id.split(":");
  const inputId = parts[0];
  const season = type === "series" ? parseInt(parts[1] || "1") : null;
  const episode = type === "series" ? parseInt(parts[2] || "1") : null;

  console.log(`📺 Parsed Request:`);
  console.log(`   Input ID: ${inputId}`);
  if (type === "series") {
    console.log(`   Season: ${season}`);
    console.log(`   Episode: ${episode}`);
  }

  // Check if the ID is an IMDB ID (starts with 'tt') and convert to TMDB
  let tmdbId = inputId;
  if (inputId.startsWith("tt")) {
    console.log(`Converting IMDB ID to TMDB ID...`);
    tmdbId = await imdbToTmdb(inputId, type);

    if (!tmdbId) {
      console.log(`Failed to convert IMDB ID ${inputId} to TMDB ID\n`);
      return { streams: [] };
    }

    console.log(`Converted to TMDB ID: ${tmdbId}`);
  }
  console.log("");

  try {
    let allStreams = [];
    console.log(
      `${type === "movie" ? "Movie" : "Series"} detected - Using ${scrapers.length} scrapers\n`,
    );

    // Normalize type for scrapers: Stremio uses 'series', but scrapers expect 'tv'
    const scraperType = type === "series" ? "tv" : type;

    const results = await Promise.allSettled(
      scrapers.map((scraper) =>
        scraper.getStreams(tmdbId, scraperType, season, episode),
      ),
    );

    results.forEach((result, index) => {
      const scraper = scrapers[index];
      if (result.status === "fulfilled") {
        const streams = result.value || [];
        console.log(`${scraper.name}: Found ${streams.length} stream(s)`);
        allStreams = allStreams.concat(streams);
      } else {
        console.log(
          `${scraper.name}: Failed - ${result.reason?.message || "Unknown error"}`,
        );
      }
    });

    console.log("");

    // Log final results
    if (allStreams.length > 0) {
      console.log(`TOTAL: Returning ${allStreams.length} stream(s)`);
      allStreams.forEach((s, i) => {
        console.log(`   [${i + 1}] ${s.name || "Unknown"}`);
      });
      console.log("");
    } else {
      console.log("No streams found from any scraper\n");
    }

    return { streams: allStreams };
  } catch (e) {
    console.log(" ERROR in stream handler:");
    console.log(`   Message: ${e.message}`);
    console.log(`   Stack: ${e.stack}\n`);
    return { streams: [] };
  }
}

// Function to create addon manifest with configuration
function createAddonManifest(config) {
  let scrapers = allScrapers;
  let description = `All ${scrapersList.length} Scrapers: ${scrapersList.map((s) => s.name).join(", ")}`;

  // Filter scrapers based on configuration
  if (config && config.scrapers && Array.isArray(config.scrapers)) {
    scrapers = allScrapers.filter((s) => config.scrapers.includes(s.name));
    description = `${scrapers.length} Selected Scrapers: ${scrapers.map((s) => s.name).join(", ")}`;
  }

  return {
    id: "megascraper",
    version: "1",
    name: "Megascraper",
    description: description,
    logo: `${BASE_URL}/assets/icon.webp`,
    resources: ["stream"],
    types: ["movie", "series"],
    catalogs: [],
    behaviorHints: {
      configurable: true,
      configurationRequired: false,
    },
  };
}

// Get scrapers based on config
function getScrapers(config) {
  if (config && config.scrapers && Array.isArray(config.scrapers)) {
    const filtered = allScrapers.filter((s) =>
      config.scrapers.includes(s.name),
    );
    console.log(
      `\n🔧 Configuration loaded: ${filtered.length}/${allScrapers.length} scrapers enabled`,
    );
    return filtered;
  }
  return allScrapers;
}

// Express app setup
const app = express();

// Serve static files (configuration page)
app.use(express.static(path.join(__dirname, "../public")));
app.use("/assets", express.static(path.join(__dirname, "../assets")));

// Helper to get base URL
const BASE_URL = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : `http://localhost:${process.env.PORT || 7000}`;

// Landing page - redirect to configure.html
app.get("/", (req, res) => {
  res.redirect("/configure.html");
});

// Manifest without configuration (default - all scrapers)
app.get("/manifest.json", (req, res) => {
  const manifest = createAddonManifest(null);
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "*");
  res.setHeader("Content-Type", "application/json");
  res.send(manifest);
});

// Manifest with configuration
app.get("/:config/manifest.json", (req, res) => {
  const config = parseConfig(req.params.config);
  const manifest = createAddonManifest(config);
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Headers", "*");
  res.setHeader("Content-Type", "application/json");
  res.send(manifest);
});

// Stream handler without configuration
app.get("/stream/:type/:id.json", async (req, res) => {
  try {
    const scrapers = getScrapers(null);
    const result = await handleStream(scrapers, req.params.type, req.params.id);
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "*");
    res.setHeader("Content-Type", "application/json");
    res.send(result);
  } catch (err) {
    console.error("Stream handler error:", err);
    res.status(500).send({ streams: [] });
  }
});

// Stream handler with configuration
app.get("/:config/stream/:type/:id.json", async (req, res) => {
  try {
    const config = parseConfig(req.params.config);
    const scrapers = getScrapers(config);
    const result = await handleStream(scrapers, req.params.type, req.params.id);
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "*");
    res.setHeader("Content-Type", "application/json");
    res.send(result);
  } catch (err) {
    console.error("Stream handler error:", err);
    res.status(500).send({ streams: [] });
  }
});

// Start server if main module
if (require.main === module) {
  const PORT = process.env.PORT || 7000;
  app.listen(PORT, () => {
    console.log(`\n${"=".repeat(60)}`);
    console.log(`MultiScraper Streams+ Stremio Addon`);
    console.log(`${"=".repeat(60)}`);
    console.log(`Server running on ${BASE_URL}`);
    console.log(`Configure at: ${BASE_URL}/configure.html`);
    console.log(`Install URL: ${BASE_URL}/manifest.json`);
    console.log(`${"=".repeat(60)}\n`);
  });
}

module.exports = app;
