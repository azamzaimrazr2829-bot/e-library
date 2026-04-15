<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Wishlist extends Model
{
    protected $fillable = [
        'user_id',
        'book_id',
        'title',
        'author',
        'cover',
        'genre',
        'year',
        'preview_url',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}