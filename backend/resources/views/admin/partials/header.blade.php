<header class="bg-white dark:bg-gray-800 shadow-md">
    <nav class="container mx-auto px-4 py-4">
        <div class="flex justify-between items-center">
            <div class="flex items-center space-x-4">
                <a href="{{ route('admin.dashboard') }}" class="flex items-center space-x-2">
                    <span class="text-xl font-bold text-red-600">{{ config('app.name') }}</span>
                    <span class="text-sm text-gray-500">Admin Panel</span>
                </a>
            </div>
            
            <div class="flex items-center space-x-4">
                <a href="{{ route('admin.dashboard') }}" class="text-gray-700 dark:text-gray-300 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium">
                    Dashboard
                </a>
                <a href="{{ route('admin.movies.index') }}" class="text-gray-700 dark:text-gray-300 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium">
                    Movies
                </a>
                <a href="{{ route('admin.users.index') }}" class="text-gray-700 dark:text-gray-300 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium">
                    Users
                </a>
                <a href="{{ route('admin.orders.index') }}" class="text-gray-700 dark:text-gray-300 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium relative">
                    Orders
                    @if(isset($pendingOrdersCount) && $pendingOrdersCount > 0)
                        <span class="absolute -top-1 -right-1 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">{{ $pendingOrdersCount }}</span>
                    @endif
                </a>
                <form action="{{ route('admin.logout') }}" method="POST" class="inline">
                    @csrf
                    <button type="submit" class="bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-red-700">
                        Logout
                    </button>
                </form>
            </div>
        </div>
    </nav>
</header>

