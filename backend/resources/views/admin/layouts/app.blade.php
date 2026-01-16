<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>@yield('title', 'Admin Panel') - {{ config('app.name') }}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
        tailwind.config = {
            darkMode: 'class',
        }
    </script>
</head>
<body class="bg-gray-50 dark:bg-gray-900">
    @include('admin.partials.header')
    
    <main class="container mx-auto px-4 py-8">
        @include('admin.partials.flash-messages')
        @yield('content')
    </main>
    
    @include('admin.partials.footer')
</body>
</html>

