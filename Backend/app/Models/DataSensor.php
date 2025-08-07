<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
class DataSensor extends Model
{
    use HasFactory;

    protected $table = 'data_sensor'; // nama tabel di database

    protected $fillable = [
        'waktu',
        'ldr',
        'suhu',
        'kelembaban',
        'soil',
        'tanah'
    ];

    public $timestamps = false;
}
