<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('image_bien', function (Blueprint $table) {
            $table->id();
            $table->foreignId('bien_id')->constrained('bien')->cascadeOnDelete();
            $table->string('chemin', 255);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('image_bien');
    }
};
