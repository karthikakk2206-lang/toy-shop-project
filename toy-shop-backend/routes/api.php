<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ToyShopController;

Route::get('/products', [ToyShopController::class, 'getProducts']);
Route::post('/products/{id}', [ToyShopController::class, 'updateProduct']);
Route::post('/bills', [ToyShopController::class, 'createBill']);
Route::get('/bills', [ToyShopController::class, 'getBills']);
Route::post('/customer/register', [ToyShopController::class, 'registerCustomer']);
Route::post('/customer/login', [ToyShopController::class, 'loginCustomer']);
Route::get('/customers', [ToyShopController::class, 'getCustomers']);
Route::delete('/products/{id}', [ToyShopController::class, 'deleteProduct']);
Route::post('/products', [ToyShopController::class, 'addProduct']);
