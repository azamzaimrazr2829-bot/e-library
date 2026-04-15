<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Http;
use Inertia\Inertia;
use Laravel\Fortify\Features;

class WelcomeController extends Controller
{
    public function index()
    {
        $stats = [
            'total_books'      => $this->fetchGoogleBooksCount(),
            'total_users'      => DB::table('users')->count(),
            'total_categories' => 50,
            'satisfaction'     => 99,
        ];

        return Inertia::render('welcome', [
            'canRegister' => Features::enabled(Features::registration()),
            'stats'       => $stats,
        ]);
    }

    private function fetchGoogleBooksCount(): int
    {
        try {
            $response = Http::timeout(5)->get('https://www.googleapis.com/books/v1/volumes', [
                'q'          => 'subject:fiction',
                'maxResults' => 1,
                // 'key'     => env('GOOGLE_BOOKS_API_KEY'),
            ]);

            if ($response->successful()) {
                return $response->json('totalItems') ?? 0;
            }
        } catch (\Exception $e) {
            // fallback jika API gagal
        }

        return 0;
    }
}