// Pobiera opinie z Google Places API (New) i zapisuje je do data/reviews.json.
// Uruchamiane przez .github/workflows/reviews.yml (klucz API zostaje w sekretach repo).
//
// Zmienne środowiskowe:
//   PLACES_API_KEY - (wymagane) klucz Google Cloud z włączonym "Places API (New)"
//   PLACE_ID       - (opcjonalne) Place ID wizytówki. Bez niego skrypt bierze placeId
//                    z data/reviews.json, a przy pierwszym uruchomieniu wyszukuje wizytówkę.

import { readFile, writeFile } from 'node:fs/promises';

const OUTPUT = new URL('../../data/reviews.json', import.meta.url);
const SEARCH_QUERY = 'Kokon Cars, Lwowska 62, 37-700 Przemyśl';
const DEFAULT_PLACE_ID = 'ChIJc8sMPfl5O0cRSPOqTZyvkic'; // Kokon Cars, Lwowska 62 (z kodu mapy Google)
const { PLACES_API_KEY } = process.env;

if (!PLACES_API_KEY) {
    console.error('Brak PLACES_API_KEY.');
    process.exit(1);
}

let previous = null;
try {
    previous = JSON.parse(await readFile(OUTPUT, 'utf8'));
    delete previous.fetchedAt;
} catch { /* brak pliku przy pierwszym uruchomieniu */ }

async function findPlaceId() {
    const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Goog-Api-Key': PLACES_API_KEY,
            'X-Goog-FieldMask': 'places.id,places.displayName,places.formattedAddress',
        },
        body: JSON.stringify({ textQuery: SEARCH_QUERY, languageCode: 'pl', regionCode: 'PL' }),
    });
    if (!res.ok) {
        console.error(`Text Search zwróciło ${res.status}: ${await res.text()}`);
        process.exit(1);
    }
    const { places = [] } = await res.json();
    places.forEach(p => console.log(`  znaleziono: ${p.displayName?.text} | ${p.formattedAddress} | ${p.id}`));
    const match = places.find(p => /kokon\s*cars/i.test(p.displayName?.text || ''));
    if (!match) {
        console.error('Nie znaleziono wizytówki "Kokon Cars". Ustaw zmienną PLACE_ID ręcznie.');
        process.exit(1);
    }
    console.log(`Wybrano: ${match.displayName.text} (${match.id})`);
    return match.id;
}

const placeId = process.env.PLACE_ID || previous?.placeId || DEFAULT_PLACE_ID || await findPlaceId();

const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=pl&regionCode=PL`;
const res = await fetch(url, {
    headers: {
        'X-Goog-Api-Key': PLACES_API_KEY,
        'X-Goog-FieldMask': 'id,displayName,rating,userRatingCount,googleMapsUri,reviews',
    },
});

if (!res.ok) {
    console.error(`Places API zwróciło ${res.status}: ${await res.text()}`);
    process.exit(1);
}

const place = await res.json();

const reviews = (place.reviews || [])
    .map(r => ({
        author: r.authorAttribution?.displayName || 'Użytkownik Google',
        authorUri: r.authorAttribution?.uri || null,
        rating: r.rating,
        // Tekst w oryginalnym języku, a jeśli go brak, tłumaczenie od Google
        text: (r.originalText?.text || r.text?.text || '').trim(),
        publishTime: r.publishTime || null,
        googleMapsUri: r.googleMapsUri || null,
    }))
    .filter(r => r.text);

const data = {
    placeId: place.id,
    name: place.displayName?.text || 'Kokon Cars',
    rating: place.rating ?? null,
    userRatingCount: place.userRatingCount ?? 0,
    googleMapsUri: place.googleMapsUri || null,
    writeReviewUri: `https://search.google.com/local/writereview?placeid=${encodeURIComponent(place.id)}`,
    reviews,
};

// Nie commitujemy codziennie, jeśli nic się nie zmieniło (pomijamy samo fetchedAt).
if (previous && JSON.stringify(previous) === JSON.stringify(data)) {
    console.log('Opinie bez zmian.');
    process.exit(0);
}

await writeFile(OUTPUT, JSON.stringify({ ...data, fetchedAt: new Date().toISOString() }, null, 2) + '\n');
console.log(`Zapisano ${reviews.length} opinii (średnia ${data.rating}, łącznie ${data.userRatingCount}).`);
