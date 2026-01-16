<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_id',
        'movie_id',
    ];

    /**
     * Order item belongs to an order
     */
    public function order()
    {
        return $this->belongsTo(Order::class);
    }

    /**
     * Order item belongs to a movie
     */
    public function movie()
    {
        return $this->belongsTo(Movie::class);
    }
}

