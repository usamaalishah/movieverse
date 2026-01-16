<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'total',
        'status',
        'payment_status',
        'stripe_payment_intent_id',
        'stripe_customer_id',
    ];

    protected $casts = [
        'total' => 'decimal:2',
    ];

    /**
     * Order belongs to a user
     */
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /**
     * Order has many order items
     */
    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }
}

