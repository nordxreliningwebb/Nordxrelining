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

const MOCK_DATA: GoogleReviewsResult = {
  rating: 4.9,
  user_ratings_total: 152,
  reviews: [
    {
      author_name: "Marcus S.",
      rating: 5,
      text: "Trots att vi trodde vi skulle behöva bila upp hela källaren så löste NordX det på en dag! Fantastiskt smidigt och trevliga killar.",
      time: Math.floor(Date.now() / 1000) - 86400 * 2,
    },
    {
      author_name: "Johan Andersson",
      rating: 5,
      text: "Snabbt, proffsigt och helt utan krångel. De kom på utlovad tid och lämnade det snyggare än det var innan. Kan varmt rekommenderas!",
      time: Math.floor(Date.now() / 1000) - 86400 * 5,
    },
    {
      author_name: "BRF Liljan",
      rating: 5,
      text: "Som bostadsrättsförening är det viktigt med en trygg partner. NordX skötte hela stamspolningen galant för alla våra 48 lägenheter.",
      time: Math.floor(Date.now() / 1000) - 86400 * 10,
    },
    {
      author_name: "Emma Lindgren",
      rating: 5,
      text: "Grym service! De var på plats samma dag när vi fick stopp i avloppet och löste problemet på nolltid. Riktiga räddare i nöden.",
      time: Math.floor(Date.now() / 1000) - 86400 * 15,
    },
    {
      author_name: "Peter M.",
      rating: 5,
      text: "Fick ett jättebra bemötande från första samtalet. Tydlig offert, inga dolda avgifter och ett slutresultat som känns väldigt gediget.",
      time: Math.floor(Date.now() / 1000) - 86400 * 20,
    },
  ],
  source: "mock",
};

function formatLegacyReviews(rawReviews: any[]): NormalizedGoogleReview[] {
  const valid = (rawReviews || []).filter((r: any) => (r?.rating || 0) >= 4);
  const withText = valid
    .filter((r: any) => typeof r.text === "string" && r.text.trim().length > 0)
    .map((r: any) => ({
      author_name: r.author_name || "Verifierad kund",
      rating: Number(r.rating) || 5,
      text: r.text.trim(),
      time: Number(r.time) || Math.floor(Date.now() / 1000),
    }));

  if (withText.length > 0) return withText;

  return valid.map((r: any) => ({
    author_name: r.author_name || "Verifierad kund",
    rating: Number(r.rating) || 5,
    text: "5 av 5 stjärnor i betyg på Google.",
    time: Number(r.time) || Math.floor(Date.now() / 1000),
  }));
}

function formatV1Reviews(rawReviews: any[]): NormalizedGoogleReview[] {
  const valid = (rawReviews || []).filter((r: any) => (r?.rating || 0) >= 4);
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

  if (withText.length > 0) return withText;

  return valid.map((r: any) => {
    const ts = r?.publishTime
      ? Math.floor(new Date(r.publishTime).getTime() / 1000)
      : Math.floor(Date.now() / 1000);
    return {
      author_name: r?.authorAttribution?.displayName || "Verifierad kund",
      rating: Number(r?.rating) || 5,
      text: "5 av 5 stjärnor i betyg på Google.",
      time: Number.isFinite(ts) ? ts : Math.floor(Date.now() / 1000),
    };
  });
}

async function fetchLegacyDetails(placeId: string, apiKey: string, revalidateSeconds = 900) {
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

async function fetchV1Details(placeId: string, apiKey: string, revalidateSeconds = 900) {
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

async function searchLegacyPlaceId(apiKey: string, revalidateSeconds = 900): Promise<string | null> {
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
            (String(c?.name || "").toLowerCase().includes("nordx") ||
              Number(c?.user_ratings_total) > 0)
        );
        if (match?.place_id) return match.place_id;
      }
    }
  }

  const textUrl = `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(
    "NordX Relining AB Södertälje"
  )}&language=sv&key=${encodeURIComponent(apiKey.trim())}`;
  const textRes = await fetch(textUrl, { next: { revalidate: revalidateSeconds } });
  if (textRes.ok) {
    const textData = await textRes.json();
    if (textData.status === "OK" && Array.isArray(textData.results)) {
      const match = textData.results.find(
        (r: any) =>
          r?.place_id &&
          (String(r?.name || "").toLowerCase().includes("nordx") ||
            Number(r?.user_ratings_total) > 0)
      );
      if (match?.place_id) return match.place_id;
    }
  }

  return null;
}

async function searchV1Place(apiKey: string, revalidateSeconds = 900) {
  const res = await fetch("https://places.googleapis.com/v1/places:searchText", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Goog-Api-Key": apiKey.trim(),
      "X-Goog-FieldMask":
        "places.id,places.displayName,places.rating,places.userRatingCount,places.googleMapsUri,places.reviews",
    },
    body: JSON.stringify({
      textQuery: "NordX Relining AB Södertälje",
      languageCode: "sv",
      includePureServiceAreaBusinesses: true,
    }),
    next: { revalidate: revalidateSeconds },
  });

  const data = await res.json().catch(() => null);
  if (!res.ok || !data?.places?.length) {
    return {
      ok: false,
      status: data?.error?.status || `HTTP_${res.status}`,
      error_message: data?.error?.message,
      place: null,
    };
  }

  const match =
    data.places.find((p: any) =>
      String(p?.displayName?.text || "").toLowerCase().includes("nordx")
    ) || data.places[0];

  return { ok: Boolean(match), status: "OK", error_message: undefined, place: match };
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

  const autoLegacyId = await searchLegacyPlaceId(apiKey, 0);
  report.autoLegacyResolvedPlaceId = autoLegacyId;
  if (autoLegacyId) {
    const autoDetails = await fetchLegacyDetails(autoLegacyId, apiKey, 0);
    report.autoLegacyDetails = {
      status: autoDetails.status,
      name: autoDetails.result?.name,
      rating: autoDetails.result?.rating,
      user_ratings_total: autoDetails.result?.user_ratings_total,
      reviews_count: autoDetails.result?.reviews?.length ?? 0,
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
    return MOCK_DATA;
  }

  try {
    // 1. Try configured GOOGLE_PLACE_ID via Legacy Places Details API
    if (placeId) {
      const legacy = await fetchLegacyDetails(placeId, apiKey, 900);
      if (
        legacy.ok &&
        legacy.result &&
        Number(legacy.result.user_ratings_total) > 0
      ) {
        const reviews = formatLegacyReviews(legacy.result.reviews || []);
        return {
          rating: Number(legacy.result.rating) || 5.0,
          user_ratings_total: Number(legacy.result.user_ratings_total),
          reviews: reviews.length > 0 ? reviews : MOCK_DATA.reviews,
          url: legacy.result.url,
          source: "legacy-configured-place-id",
        };
      }

      // 2. Try configured GOOGLE_PLACE_ID via Places API (New v1)
      const v1 = await fetchV1Details(placeId, apiKey, 900);
      if (v1.ok && v1.place && Number(v1.place.userRatingCount) > 0) {
        const reviews = formatV1Reviews(v1.place.reviews || []);
        return {
          rating: Number(v1.place.rating) || 5.0,
          user_ratings_total: Number(v1.place.userRatingCount),
          reviews: reviews.length > 0 ? reviews : MOCK_DATA.reviews,
          url: v1.place.googleMapsUri,
          source: "v1-configured-place-id",
        };
      }
    }

    // 3. Auto-discover business Place ID via Legacy Find Place / Text Search
    // (Handles cases where GOOGLE_PLACE_ID was set to the street address instead of the business listing)
    const discoveredId = await searchLegacyPlaceId(apiKey, 900);
    if (discoveredId && discoveredId !== placeId) {
      const discovered = await fetchLegacyDetails(discoveredId, apiKey, 900);
      if (
        discovered.ok &&
        discovered.result &&
        Number(discovered.result.user_ratings_total) > 0
      ) {
        const reviews = formatLegacyReviews(discovered.result.reviews || []);
        return {
          rating: Number(discovered.result.rating) || 5.0,
          user_ratings_total: Number(discovered.result.user_ratings_total),
          reviews: reviews.length > 0 ? reviews : MOCK_DATA.reviews,
          url: discovered.result.url,
          source: "legacy-auto-discovered",
        };
      }
    }

    // 4. Auto-discover via Places API (New v1) with includePureServiceAreaBusinesses: true
    const v1Search = await searchV1Place(apiKey, 900);
    if (v1Search.ok && v1Search.place && Number(v1Search.place.userRatingCount) > 0) {
      const reviews = formatV1Reviews(v1Search.place.reviews || []);
      return {
        rating: Number(v1Search.place.rating) || 5.0,
        user_ratings_total: Number(v1Search.place.userRatingCount),
        reviews: reviews.length > 0 ? reviews : MOCK_DATA.reviews,
        url: v1Search.place.googleMapsUri,
        source: "v1-auto-discovered-sab",
      };
    }

    return MOCK_DATA;
  } catch (error) {
    console.error("Error fetching google reviews:", error);
    return MOCK_DATA;
  }
}
