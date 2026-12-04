<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('agence', function (Blueprint $table) {
            $table->unsignedBigInteger('id')->primary();
            $table->string('adresse', 255)->nullable();

            $table->foreign('id')->references('id')->on('utilisateur')->cascadeOnDelete();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('agence');
    }
};
