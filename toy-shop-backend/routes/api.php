<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ToyShopController;

// Public routes (Token thevai illa)
Route::get('/products', [ToyShopController::class, 'getProducts']);
Route::post('/products', [ToyShopController::class, 'addProduct']);
Route::post('/products/{id}', [ToyShopController::class, 'updateProduct']);
Route::delete('/products/{id}', [ToyShopController::class, 'deleteProduct']);
Route::post('/customer/register', [ToyShopController::class, 'registerCustomer']);
Route::post('/customer/login', [ToyShopController::class, 'loginCustomer']);
Route::get('/customers', [ToyShopController::class, 'getCustomers']);

// Protected routes (Login Token iruntha mattum thaan work aagum!)
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/bills', [ToyShopController::class, 'createBill']);
    Route::get('/bills', [ToyShopController::class, 'getBills']);
});