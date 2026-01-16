<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Invoice #{{ $order->id }}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'DejaVu Sans', sans-serif;
            font-size: 12px;
            color: #333;
            line-height: 1.6;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            padding: 40px;
        }
        .header {
            border-bottom: 2px solid #dc2626;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        .header h1 {
            color: #dc2626;
            font-size: 28px;
            margin-bottom: 10px;
        }
        .header p {
            color: #666;
            font-size: 11px;
        }
        .invoice-info {
            display: table;
            width: 100%;
            margin-bottom: 30px;
        }
        .invoice-info-row {
            display: table-row;
        }
        .invoice-info-cell {
            display: table-cell;
            width: 50%;
            vertical-align: top;
            padding: 10px;
        }
        .invoice-info-cell.right {
            text-align: right;
        }
        .section-title {
            font-size: 14px;
            font-weight: bold;
            color: #333;
            margin-bottom: 10px;
            text-transform: uppercase;
        }
        .info-item {
            margin-bottom: 5px;
            font-size: 11px;
        }
        .info-label {
            font-weight: bold;
            color: #666;
        }
        .items-table {
            width: 100%;
            border-collapse: collapse;
            margin-bottom: 30px;
        }
        .items-table thead {
            background-color: #f3f4f6;
        }
        .items-table th {
            padding: 12px;
            text-align: left;
            font-size: 11px;
            font-weight: bold;
            color: #333;
            border-bottom: 2px solid #ddd;
        }
        .items-table td {
            padding: 12px;
            font-size: 11px;
            border-bottom: 1px solid #eee;
        }
        .items-table tbody tr:last-child td {
            border-bottom: none;
        }
        .text-right {
            text-align: right;
        }
        .text-center {
            text-align: center;
        }
        .total-section {
            margin-top: 20px;
            padding-top: 20px;
            border-top: 2px solid #ddd;
        }
        .total-row {
            display: flex;
            justify-content: space-between;
            margin-bottom: 10px;
            font-size: 12px;
        }
        .total-row.final {
            font-size: 16px;
            font-weight: bold;
            color: #dc2626;
            margin-top: 10px;
            padding-top: 10px;
            border-top: 1px solid #ddd;
        }
        .footer {
            margin-top: 50px;
            padding-top: 20px;
            border-top: 1px solid #eee;
            text-align: center;
            font-size: 10px;
            color: #999;
        }
        .status-badge {
            display: inline-block;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 10px;
            font-weight: bold;
        }
        .status-succeeded {
            background-color: #d1fae5;
            color: #065f46;
        }
        .status-pending {
            background-color: #fef3c7;
            color: #92400e;
        }
        .status-failed {
            background-color: #fee2e2;
            color: #991b1b;
        }
        .status-processing {
            background-color: #dbeafe;
            color: #1e40af;
        }
    </style>
</head>
<body>
    <div class="container">
        <!-- Header -->
        <div class="header">
            <h1>{{ config('app.name') }}</h1>
            <p>Invoice #{{ $order->id }}</p>
            <p>Date: {{ $order->created_at->format('F d, Y') }}</p>
        </div>

        <!-- Invoice Information -->
        <div class="invoice-info">
            <div class="invoice-info-row">
                <div class="invoice-info-cell">
                    <div class="section-title">Bill To:</div>
                    <div class="info-item">
                        <span class="info-label">Name:</span> {{ $order->user->name }}
                    </div>
                    <div class="info-item">
                        <span class="info-label">Email:</span> {{ $order->user->email }}
                    </div>
                </div>
                <div class="invoice-info-cell right">
                    <div class="section-title">Order Information:</div>
                    <div class="info-item">
                        <span class="info-label">Order ID:</span> #{{ $order->id }}
                    </div>
                    <div class="info-item">
                        <span class="info-label">Status:</span> 
                        <span class="status-badge status-{{ $order->status }}">
                            {{ ucfirst($order->status) }}
                        </span>
                    </div>
                    <div class="info-item">
                        <span class="info-label">Payment Status:</span> 
                        <span class="status-badge status-{{ $order->payment_status }}">
                            {{ ucfirst($order->payment_status) }}
                        </span>
                    </div>
                    @if($order->stripe_payment_intent_id)
                    <div class="info-item">
                        <span class="info-label">Payment ID:</span> {{ $order->stripe_payment_intent_id }}
                    </div>
                    @endif
                </div>
            </div>
        </div>

        <!-- Order Items -->
        <table class="items-table">
            <thead>
                <tr>
                    <th style="width: 60%;">Item</th>
                    <th style="width: 40%;" class="text-right">Price</th>
                </tr>
            </thead>
            <tbody>
                @foreach($order->items as $item)
                <tr>
                    <td>
                        <strong>{{ $item->movie->title }}</strong>
                    </td>
                    <td class="text-right">$9.99</td>
                </tr>
                @endforeach
            </tbody>
        </table>

        <!-- Total Section -->
        <div class="total-section">
            <div class="total-row">
                <span>Subtotal:</span>
                <span>${{ number_format($order->total, 2) }}</span>
            </div>
            <div class="total-row">
                <span>Tax:</span>
                <span>$0.00</span>
            </div>
            <div class="total-row final">
                <span>Total:</span>
                <span>${{ number_format($order->total, 2) }}</span>
            </div>
        </div>

        <!-- Footer -->
        <div class="footer">
            <p>Thank you for your business!</p>
            <p>{{ config('app.name') }} - This is a computer-generated invoice.</p>
        </div>
    </div>
</body>
</html>

