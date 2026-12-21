// Pobiera opinie z Google Places API (New) i zapisuje je do data/reviews.json.
// Uruchamiane przez .github/workflows/reviews.yml (klucz API zostaje w sekretach repo).
//
// Wymagane zmienne środowiskowe:
//   PLACES_API_KEY - klucz Google Cloud z włączonym "Places API (New)"
//   PLACE_ID       - Place ID wizytówki Kokon Cars (np. ChIJ...)

import { readFile, writeFile } from 'node:fs/promises';

const OUTPUT = new URL('../../data/reviews.json', import.meta.url);
const { PLACES_API_KEY, PLACE_ID } = process.env;

if (!PLACES_API_KEY || !PLACE_ID) {
    console.error('Brak PLACES_API_KEY lub PLACE_ID.');
    process.exit(1);
}

const url = `https://places.googleapis.com/v1/places/${encodeURIComponent(PLACE_ID)}?languageCode=pl&regionCode=PL`;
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
let previous = null;
try {
    previous = JSON.parse(await readFile(OUTPUT, 'utf8'));
    delete previous.fetchedAt;
} catch { /* brak pliku przy pierwszym uruchomieniu */ }

if (previous && JSON.stringify(previous) === JSON.stringify(data)) {
    console.log('Opinie bez zmian.');
    process.exit(0);
}

await writeFile(OUTPUT, JSON.stringify({ ...data, fetchedAt: new Date().toISOString() }, null, 2) + '\n');
console.log(`Zapisano ${reviews.length} opinii (średnia ${data.rating}, łącznie ${data.userRatingCount}).`);
