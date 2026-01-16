# Role-Based Access Control (RBAC) Setup Guide

## Overview
Your MovieVerse application now has role-based access control implemented. Only users with the Administrator role (role = 1) can access the Filament admin panel.

## User Roles

| Role ID | Role Name    | Can Access Filament? | Description                    |
|---------|--------------|----------------------|--------------------------------|
| 1       | Administrator | ✅ Yes              | Full access to admin panel     |
| 2       | Employee     | ❌ No               | Cannot access admin panel      |
| 3       | Customer     | ❌ No (Default)     | Regular users, movie viewers   |

## How It Works

### 1. **Database Schema**
A new `role` column has been added to the `users` table with a default value of `3` (Customer).

```sql
-- Migration: 2026_01_14_add_role_to_users_table.php
ALTER TABLE users ADD COLUMN role INT DEFAULT 3;
```

### 2. **User Model (`app/Models/User.php`)**
Helper methods have been added to check user roles:

```php
$user->isAdmin();      // Returns true if role === 1
$user->isEmployee();   // Returns true if role === 2
$user->isCustomer();   // Returns true if role === 3
```

### 3. **Authorization Gate (`app/Providers/AuthServiceProvider.php`)**
A Gate has been defined for admin access:

```php
Gate::define('access-filament', function ($user) {
    return $user->isAdmin();
});
```

### 4. **Middleware (`app/Http/Middleware/FilamentAdminMiddleware.php`)**
Middleware checks the user's role before allowing access to admin routes:
- If user is not authenticated → Redirect to login
- If user is not admin → Redirect to home with error message
- If user is admin → Allow access

### 5. **Route Protection (`routes/web.php`)**
All Filament admin routes are protected with the `admin` middleware:

```php
Route::middleware(['auth', 'admin'])->group(function () {
    // Filament routes are registered here
});
```

## Making a User an Administrator

### Option 1: Using the Artisan Command (Recommended)
```bash
php artisan make:admin user@example.com
```

**Example:**
```bash
docker exec backend-laravel-1 php artisan make:admin abc@gmail.com
```

### Option 2: Using Tinker
```bash
php artisan tinker
```

Then in Tinker:
```php
$user = User::where('email', 'abc@gmail.com')->first();
$user->update(['role' => 1]); // Make admin
```

### Option 3: Using the Seeder
Run the RoleSeeder to create test users with different roles:

```bash
php artisan db:seed --class=RoleSeeder
```

This creates:
- **admin@example.com** - Administrator (role = 1)
- **employee@example.com** - Employee (role = 2)
- **customer@example.com** - Customer (role = 3)
- Password: `password`

## Creating New Users with Roles

When creating new users via API signup, they automatically get role = 3 (Customer).

If you need to create admin/employee users programmatically:

```php
// Create an admin user
User::create([
    'name' => 'John Doe',
    'email' => 'john@example.com',
    'password' => Hash::make('password'),
    'role' => 1, // Administrator
]);

// Create an employee user
User::create([
    'name' => 'Jane Smith',
    'email' => 'jane@example.com',
    'password' => Hash::make('password'),
    'role' => 2, // Employee
]);
```

## Testing the Setup

### Test 1: Admin Access
1. Login with an admin user (role = 1)
2. Navigate to `/admin` (Filament panel)
3. ✅ Should have full access to admin panel

### Test 2: Non-Admin Access
1. Login with a customer user (role = 3)
2. Navigate to `/admin` (Filament panel)
3. ❌ Should be redirected with error: "Unauthorized! Only administrators can access this panel."

### Test 3: Unauthenticated Access
1. Try to access `/admin` without logging in
2. ❌ Should be redirected to login page

## Key Files Modified/Created

| File | Type | Purpose |
|------|------|---------|
| `database/migrations/2026_01_14_add_role_to_users_table.php` | Migration | Adds role column to users table |
| `app/Models/User.php` | Model | Added isAdmin(), isEmployee(), isCustomer() methods |
| `app/Providers/AuthServiceProvider.php` | Provider | Defined 'access-filament' Gate |
| `app/Http/Middleware/FilamentAdminMiddleware.php` | Middleware | Checks user role before allowing access |
| `app/Http/Kernel.php` | Kernel | Registered 'admin' middleware alias |
| `routes/web.php` | Routes | Protected Filament routes with admin middleware |
| `app/Console/Commands/MakeAdmin.php` | Command | Artisan command to make user an admin |
| `database/seeders/RoleSeeder.php` | Seeder | Creates test users with different roles |

## Security Notes

⚠️ **Important**: Always verify user roles on the backend before allowing sensitive operations. The frontend should never be trusted for authorization.

✅ **Best Practices**:
- Always use the middleware to protect admin routes
- Check roles in controllers before processing admin requests
- Use Gates/Policies for fine-grained authorization
- Never expose sensitive operations to non-admin users
- Log admin activities for audit trails

## Future Enhancements

Consider implementing:
1. **Permission-based system** - More granular control than just roles
2. **Role-based route model binding** - Define routes per role
3. **Audit logging** - Track who did what and when
4. **Soft deletes** - Archive instead of permanently deleting
5. **Activity logging** - Monitor all admin activities
