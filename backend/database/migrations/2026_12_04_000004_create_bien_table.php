<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('bien', function (Blueprint $table) {
            $table->id();
            $table->foreignId('agence_id')->constrained('agence')->cascadeOnDelete();
            $table->string('titre', 200);
            $table->enum('type_bien', ['appartement', 'maison', 'studio']);
            $table->enum('transaction', ['louer', 'acheter']);
            $table->decimal('prix', 10, 2);
            $table->decimal('surface', 8, 2)->nullable();
            $table->integer('nb_chambres')->nullable();
            $table->integer('etage')->nullable();
            $table->boolean('ascenseur')->default(false);
            $table->string('ville', 100);
            $table->string('adresse', 255);
            $table->enum('statut', ['disponible', 'reserve', 'finalise'])->default('disponible');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('bien');
    }
};
