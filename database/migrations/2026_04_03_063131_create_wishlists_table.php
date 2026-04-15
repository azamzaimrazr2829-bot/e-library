<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('wishlists', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->string('book_id');
            $table->string('title');
            $table->string('author')->nullable();
            $table->string('cover')->nullable();
            $table->string('genre')->nullable();
            $table->string('year')->nullable();
            $table->string('preview_url')->nullable();
            $table->timestamps();

            // Satu user tidak bisa wishlist buku yang sama dua kali
            $table->unique(['user_id', 'book_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('wishlists');
    }
};