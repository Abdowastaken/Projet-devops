<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('client', function (Blueprint $table) {
            $table->string('cin', 20)->unique()->after('id');
            $table->date('date_naissance')->after('cin');
        });
    }

    public function down(): void
    {
        Schema::table('client', function (Blueprint $table) {
            $table->dropUnique(['cin']);
            $table->dropColumn(['cin', 'date_naissance']);
        });
    }
};
