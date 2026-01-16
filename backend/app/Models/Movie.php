<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Movie extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'poster',
        'rating',
    ];

    /**
     * Movie belongs to a user
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Movie has many cart items
     */
    public function cartItems()
    {
        return $this->hasMany(Cart::class);
    }
}
