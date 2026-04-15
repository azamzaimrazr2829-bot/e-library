<?php

namespace App\Http\Controllers;

use App\Models\Wishlist;
use Illuminate\Http\Request;
use Inertia\Inertia;

class WishlistController extends Controller
{
    // Tampilkan halaman wishlist user
    public function index(Request $request)
    {
        $wishlists = Wishlist::where('user_id', $request->user()->id)
            ->latest()
            ->get();

        return Inertia::render('wishlist', [
            'wishlists' => $wishlists,
        ]);
    }

    // Tambah buku ke wishlist
    public function store(Request $request)
    {
        $request->validate([
            'book_id'     => 'required|string',
            'title'       => 'required|string',
            'author'      => 'nullable|string',
            'cover'       => 'nullable|string',
            'genre'       => 'nullable|string',
            'year'        => 'nullable|string',
            'preview_url' => 'nullable|string',
        ]);

        // Cek apakah sudah ada di wishlist
        $exists = Wishlist::where('user_id', $request->user()->id)
            ->where('book_id', $request->book_id)
            ->exists();

        if ($exists) {
            return back()->with('info', 'Buku sudah ada di wishlist.');
        }

        Wishlist::create([
            'user_id'     => $request->user()->id,
            'book_id'     => $request->book_id,
            'title'       => $request->title,
            'author'      => $request->author,
            'cover'       => $request->cover,
            'genre'       => $request->genre,
            'year'        => $request->year,
            'preview_url' => $request->preview_url,
        ]);

        return back()->with('success', 'Buku berhasil ditambahkan ke wishlist!');
    }

    // Hapus buku dari wishlist
    public function destroy(Request $request, string $bookId)
    {
        Wishlist::where('user_id', $request->user()->id)
            ->where('book_id', $bookId)
            ->delete();

        return back()->with('success', 'Buku dihapus dari wishlist.');
    }
}