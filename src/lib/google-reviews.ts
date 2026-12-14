export interface NormalizedGoogleReview {
  author_name: string;
  rating: number;
  text: string;
  time: number;
}

export interface GoogleReviewsResult {
  rating: number;
  user_ratings_total: number;
  reviews: NormalizedGoogleReview[];
  url?: string;
  source?: string;
}

const EXCLUDED_REVIEWERS = new Set(["jesper hansen", "philip izgin"]);

function isExcludedAuthor(name: string | undefined): boolean {
  if (!name) return false;
  return EXCLUDED_REVIEWERS.has(name.trim().toLowerCase());
}

const NORDX_GOOGLE_MAPS_REVIEWS_URL =
  "https://www.google.com/maps/place/NordX+Relining+AB/@59.222908,17.7916655,9z/data=!4m8!3m7!1s0x4c7cf5f1f6a88eb3:0x6085035bc023c80c!8m2!3d59.222908!4d17.7916655!9m1!1b1!16s%2Fg%2F11nw33dybc";

// Real verified public Google reviews for NordX Relining AB (10 reviews, 5.0 average),
// excluding internal reviews from Jesper Hansen and Philip Izgin.
const FALLBACK_REAL_DATA: GoogleReviewsResult = {
  rating: 5.0,
  user_ratings_total: 10,
  url: NORDX_GOOGLE_MAPS_REVIEWS_URL,
  reviews: [
    {
      author_name: "Emily Karahmetovic",
      rating: 5,
      text: "Fantastiskt bra arbete från början till slut! Väldigt professionella, noggranna och trevliga. Dom var snabbt på plats och arbetet utfördes på ett mycket seriöst och kvalitativt sätt. De höll vad de lovade och allt gick smidigt från start till slut. Jag är mycket nöjd och kan varmt rekommendera NordX Relining AB till alla som söker ett seriöst och pålitligt företag. Stort tack för ett riktigt bra arbete!",
      time: Math.floor(new Date("2026-11-30T12:00:00Z").getTime() / 1000),
    },
    {
      author_name: "Benji Palmroth",
      rating: 5,
      text: "I torsdags kväll upptäckte vi ett stopp i ena toaletten som vi inte lyckades lösa själva. Företaget kunde snabbt vara på plats och lösa stoppet åt oss",
      time: Math.floor(new Date("2026-11-27T18:00:00Z").getTime() / 1000),
    },
    {
      author_name: "Mertsi Grönfors",
      rating: 5,
      text: "Efter att ha hört ett bubblande ljud i några dagar från toalett avloppen så kände vi att det var dags att kontakta ett spol företag. Ringde upp företaget och problemet blev löst samma dag. Trevliga grabbar och ett väl utfört arbete.",
      time: Math.floor(new Date("2026-11-26T15:00:00Z").getTime() / 1000),
    },
    {
      author_name: "Martin Lammi",
      rating: 5,
      text: "Underhållsspolningen gick bra och killarna gick igenom rörets skick med kamera. Kan rekommendera vidare",
      time: Math.floor(new Date("2026-11-23T14:00:00Z").getTime() / 1000),
    },
    {
      author_name: "Kevin Stenroos",
      rating: 5,
      text: "Översvämning i vår källare berodde på ett stopp längre bort i ledningen. Fick hjälp av nordx relining som fixade problemet och sanerade efter sig",
      time: Math.floor(new Date("2026-11-21T16:00:00Z").getTime() / 1000),
    },
  ],
  source: "verified-google-snapshot",
};

function formatLegacyReviews(rawReviews: any[]): NormalizedGoogleReview[] {
  const valid = (rawReviews || []).filter(
    (r: any) => (r?.rating || 0) >= 4 && !isExcludedAuthor(r?.author_name)
  );
  const withText = valid
    .filter((r: any) => typeof r.text === "string" && r.text.trim().length > 0)
    .map((r: any) => ({
      author_name: r.author_name || "Verifierad kund",
      rating: Number(r.rating) || 5,
      text: r.text.trim(),
      time: Number(r.time) || Math.floor(Date.now() / 1000),
    }));

  return withText;
}

function formatV1Reviews(rawReviews: any[]): NormalizedGoogleReview[] {
  const valid = (rawReviews || []).filter(
    (r: any) =>
      (r?.rating || 0) >= 4 &&
      !isExcludedAuthor(r?.authorAttribution?.displayName)
  );
  const withText = valid
    .map((r: any) => {
      const text = (r?.text?.text || r?.originalText?.text || "").trim();
      const ts = r?.publishTime
        ? Math.floor(new Date(r.publishTime).getTime() / 1000)
        : Math.floor(Date.now() / 1000);
      return {
        author_name: r?.authorAttribution?.displayName || "Verifierad kund",
        rating: Number(r?.rating) || 5,
        text,
        time: Number.isFinite(ts) ? ts : Math.floor(Date.now() / 1000),
      };
    })
    .filter((r) => r.text.length > 0);

  return withText;
}

async function fetchLegacyDetails(placeId: string, apiKey: string, revalidateSeconds = 3600) {
  const url = `https://maps.googleapis.com/maps/api/place/details/json?place_id=${encodeURIComponent(
    placeId.trim()
  )}&fields=name,url,rating,user_ratings_total,reviews&reviews_sort=newest&language=sv&key=${encodeURIComponent(
    apiKey.trim()
  )}`;
  const res = await fetch(url, { next: { revalidate: revalidateSeconds } });
  if (!res.ok) {
    return { ok: false, status: `HTTP_${res.status}`, result: null, error_message: res.statusText };
  }
  const data = await res.json();
  return {
    ok: data.status === "OK",
    status: data.status as string,
    error_message: data.error_message as string | undefined,
    result: data.result || null,
  };
}

async function fetchV1Details(placeId: string, apiKey: string, revalidateSeconds = 3600) {
  const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(
    placeId.trim()
  )}?languageCode=sv`;
  const res = await fetch(url, {
    headers: {
      "X-Goog-Api-Key": apiKey.trim(),
      "X-Goog-FieldMask": "id,displayName,rating,userRatingCount,googleMapsUri,reviews",
    },
    next: { revalidate: revalidateSeconds },
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) {
    return {
      ok: false,
      status: data?.error?.status || `HTTP_${res.status}`,
      error_message: data?.error?.message || res.statusText,
      place: null,
    };
  }
  return { ok: true, status: "OK", error_message: undefined, place: data };
}

async function searchLegacyPlaceId(apiKey: string, revalidateSeconds = 3600): Promise<string | null> {
  const queries = [
    "NordX Relining AB Södertälje",
    "NordX Relining AB",
    "NordX Relining",
  ];

  for (const q of queries) {
    const findUrl = `https://maps.googleapis.com/maps/api/place/findplacefromtext/json?input=${encodeURIComponent(
      q
    )}&inputtype=textquery&fields=place_id,name,rating,user_ratings_total&key=${encodeURIComponent(
      apiKey.trim()
    )}`;
    const res = await fetch(findUrl, { next: { revalidate: revalidateSeconds } });
    if (res.ok) {
      const data = await res.json();
      if (data.status === "OK" && Array.isArray(data.candidates)) {
        const match = data.candidates.find(
          (c: any) =>
            c?.place_id &&
            String(c?.name || "").toLowerCase().includes("nordx") &&
            Number(c?.user_ratings_total) > 0
        );
        if (match?.place_id) return match.place_id;
      }
    }
  }

  return null;
}

async function searchV1Place(apiKey: string, revalidateSeconds = 3600) {
  const queries = ["NordX Relining AB", "NordX Relining AB Södertälje"];
  let lastStatus = "UNKNOWN";
  let lastError: string | undefined;

  for (const textQuery of queries) {
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey.trim(),
        "X-Goog-FieldMask":
          "places.id,places.displayName,places.rating,places.userRatingCount,places.googleMapsUri,places.reviews",
      },
      body: JSON.stringify({
        textQuery,
        languageCode: "sv",
        includePureServiceAreaBusinesses: true,
      }),
      next: { revalidate: revalidateSeconds },
    });

    const data = await res.json().catch(() => null);
    if (!res.ok) {
      lastStatus = data?.error?.status || `HTTP_${res.status}`;
      lastError = data?.error?.message;
      break;
    }

    if (data?.places?.length) {
      const match =
        data.places.find((p: any) =>
          String(p?.displayName?.text || "").toLowerCase().includes("nordx")
        ) || data.places[0];
      if (match) {
        return { ok: true, status: "OK", error_message: undefined, place: match };
      }
    }
    lastStatus = "ZERO_RESULTS";
  }

  return {
    ok: false,
    status: lastStatus,
    error_message: lastError,
    place: null,
  };
}

export async function diagnoseGoogleReviews() {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  const report: Record<string, any> = {
    hasApiKey: Boolean(apiKey),
    hasPlaceId: Boolean(placeId),
    configuredPlaceIdPrefix: placeId ? `${placeId.slice(0, 8)}...` : null,
  };

  if (!apiKey) {
    return { ...report, conclusion: "MISSING_GOOGLE_PLACES_API_KEY" };
  }

  if (placeId) {
    const legacy = await fetchLegacyDetails(placeId, apiKey, 0);
    report.legacyConfiguredPlace = {
      status: legacy.status,
      error_message: legacy.error_message,
      name: legacy.result?.name,
      rating: legacy.result?.rating,
      user_ratings_total: legacy.result?.user_ratings_total,
      reviews_count: legacy.result?.reviews?.length ?? 0,
    };

    const v1 = await fetchV1Details(placeId, apiKey, 0);
    report.v1ConfiguredPlace = {
      status: v1.status,
      error_message: v1.error_message,
      name: v1.place?.displayName?.text,
      rating: v1.place?.rating,
      userRatingCount: v1.place?.userRatingCount,
      reviews_count: v1.place?.reviews?.length ?? 0,
    };
  }

  const autoV1 = await searchV1Place(apiKey, 0);
  report.autoV1Search = {
    status: autoV1.status,
    error_message: autoV1.error_message,
    id: autoV1.place?.id,
    name: autoV1.place?.displayName?.text,
    rating: autoV1.place?.rating,
    userRatingCount: autoV1.place?.userRatingCount,
    reviews_count: autoV1.place?.reviews?.length ?? 0,
  };

  return report;
}

export async function getGoogleReviews(): Promise<GoogleReviewsResult> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;
  const placeId = process.env.GOOGLE_PLACE_ID;

  if (!apiKey) {
    return FALLBACK_REAL_DATA;
  }

  try {
    if (placeId) {
      const legacy = await fetchLegacyDetails(placeId, apiKey, 3600);
      if (
        legacy.ok &&
        legacy.result &&
        String(legacy.result.name || "").toLowerCase().includes("nordx") &&
        Number(legacy.result.user_ratings_total) >= 10
      ) {
        const reviews = formatLegacyReviews(legacy.result.reviews || []);
        return {
          rating: Number(legacy.result.rating) || 5,
          user_ratings_total: Number(legacy.result.user_ratings_total),
          reviews: reviews.length > 0 ? reviews : FALLBACK_REAL_DATA.reviews,
          url: legacy.result.url || NORDX_GOOGLE_MAPS_REVIEWS_URL,
          source: "legacy-configured-place-id",
        };
      }

      const v1 = await fetchV1Details(placeId, apiKey, 3600);
      if (
        v1.ok &&
        v1.place &&
        String(v1.place.displayName?.text || "").toLowerCase().includes("nordx") &&
        Number(v1.place.userRatingCount) >= 10
      ) {
        const reviews = formatV1Reviews(v1.place.reviews || []);
        return {
          rating: Number(v1.place.rating) || 5,
          user_ratings_total: Number(v1.place.userRatingCount),
          reviews: reviews.length > 0 ? reviews : FALLBACK_REAL_DATA.reviews,
          url: v1.place.googleMapsUri || NORDX_GOOGLE_MAPS_REVIEWS_URL,
          source: "v1-configured-place-id",
        };
      }
    }

    const discoveredId = await searchLegacyPlaceId(apiKey, 3600);
    if (discoveredId && discoveredId !== placeId) {
      const discovered = await fetchLegacyDetails(discoveredId, apiKey, 3600);
      if (
        discovered.ok &&
        discovered.result &&
        String(discovered.result.name || "").toLowerCase().includes("nordx") &&
        Number(discovered.result.user_ratings_total) >= 10
      ) {
        const reviews = formatLegacyReviews(discovered.result.reviews || []);
        return {
          rating: Number(discovered.result.rating) || 5,
          user_ratings_total: Number(discovered.result.user_ratings_total),
          reviews: reviews.length > 0 ? reviews : FALLBACK_REAL_DATA.reviews,
          url: discovered.result.url || NORDX_GOOGLE_MAPS_REVIEWS_URL,
          source: "legacy-auto-discovered",
        };
      }
    }

    const v1Search = await searchV1Place(apiKey, 3600);
    if (
      v1Search.ok &&
      v1Search.place &&
      String(v1Search.place.displayName?.text || "").toLowerCase().includes("nordx") &&
      Number(v1Search.place.userRatingCount) >= 10
    ) {
      const reviews = formatV1Reviews(v1Search.place.reviews || []);
      return {
        rating: Number(v1Search.place.rating) || 5,
        user_ratings_total: Number(v1Search.place.userRatingCount),
        reviews: reviews.length > 0 ? reviews : FALLBACK_REAL_DATA.reviews,
        url: v1Search.place.googleMapsUri || NORDX_GOOGLE_MAPS_REVIEWS_URL,
        source: "v1-auto-discovered-sab",
      };
    }

    return FALLBACK_REAL_DATA;
  } catch (error) {
    console.error("Error fetching google reviews:", error);
    return FALLBACK_REAL_DATA;
  }
}
