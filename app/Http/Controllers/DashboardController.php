<?php

namespace App\Http\Controllers;

use App\Models\Wishlist;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index(Request $request)
    {
        $apiKey = config('services.google_books.key');

        // Query rekomendasi
        $queries = ['novel indonesia', 'self improvement', 'science popular', 'teknologi'];
        $recommended = [];

        foreach ($queries as $query) {
            $response = Http::get('https://www.googleapis.com/books/v1/volumes', [
                'q'            => $query,
                'key'          => $apiKey,
                'maxResults'   => 15, // Ditingkatkan dari 4 menjadi 15 per query
                'langRestrict' => 'id',
                'printType'    => 'books',
                'orderBy'      => 'relevance',
            ]);

            if ($response->successful()) {
                $items = $response->json('items', []);
                foreach ($items as $item) {
                    $info = $item['volumeInfo'] ?? [];
                    $recommended[] = [
                        'id'          => $item['id'],
                        'title'       => $info['title'] ?? 'Tanpa Judul',
                        'author'      => implode(', ', $info['authors'] ?? ['Unknown']),
                        'genre'       => $info['categories'][0] ?? 'Umum',
                        'year'        => isset($info['publishedDate'])
                                            ? substr($info['publishedDate'], 0, 4)
                                            : '-',
                        'rating'      => round($info['averageRating'] ?? 0),
                        'cover'       => isset($info['imageLinks']['thumbnail'])
                                            ? str_replace('http://', 'https://', $info['imageLinks']['thumbnail'])
                                            : null,
                        'description' => isset($info['description'])
                                            ? substr(strip_tags($info['description']), 0, 120) . '...'
                                            : 'Deskripsi tidak tersedia.',
                        'pages'       => $info['pageCount'] ?? 0,
                        'preview_url' => $info['previewLink'] ?? null,
                    ];
                }
            }
        }

        $unique = collect($recommended)
            ->unique('id')
            ->values()
            ->take(60) 
            ->toArray();

        $user = $request->user();

        $stats = [
            'wishlist' => $user->wishlists()->count(),
            'read'     => 0,
            'reviews'  => 0,
        ];

        return Inertia::render('dashboard', [
            'stats'       => $stats,
            'recommended' => $unique,
        ]);
    }

    // ... fungsi reader tetap sama ...
    public function reader(Request $request, string $bookId)
    {
        $user = $request->user();

        $wishlist = Wishlist::where('user_id', $user->id)
            ->where('book_id', $bookId)
            ->first();

        if (!$wishlist) {
            $apiKey  = config('services.google_books.key');
            $response = Http::get("https://www.googleapis.com/books/v1/volumes/{$bookId}", [
                'key' => $apiKey,
            ]);

            if (!$response->successful()) {
                abort(404, 'Buku tidak ditemukan.');
            }

            $item = $response->json();
            $info = $item['volumeInfo'] ?? [];

            $book = [
                'id'          => $item['id'],
                'book_id'     => $item['id'],
                'title'       => $info['title'] ?? 'Tanpa Judul',
                'author'      => implode(', ', $info['authors'] ?? []),
                'cover'       => isset($info['imageLinks']['thumbnail'])
                                    ? str_replace('http://', 'https://', $info['imageLinks']['thumbnail'])
                                    : null,
                'genre'       => $info['categories'][0] ?? null,
                'year'        => isset($info['publishedDate'])
                                    ? substr($info['publishedDate'], 0, 4)
                                    : null,
                'preview_url' => $info['previewLink'] ?? null,
            ];

            return Inertia::render('reader', [
                'book'        => $book,
                'isWishlisted' => false,
            ]);
        }

        return Inertia::render('reader', [
            'book' => [
                'id'          => $wishlist->id,
                'book_id'     => $wishlist->book_id,
                'title'       => $wishlist->title,
                'author'      => $wishlist->author,
                'cover'       => $wishlist->cover,
                'genre'       => $wishlist->genre,
                'year'        => $wishlist->year,
                'preview_url' => $wishlist->preview_url,
            ],
            'isWishlisted' => true,
        ]);
    }
}