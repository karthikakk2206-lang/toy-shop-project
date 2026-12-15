<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ToyShopController extends Controller
{
    public function getProducts()
    {
        return response()->json(DB::table('products')->get());
    }

    public function updateProduct(Request $request, $id)
    {
        $data = [
            'name' => $request->input('name'),
            'price' => $request->input('price'),
            'stock' => $request->input('stock'),
        ];

        if ($request->hasFile('image')) {
            $file = $request->file('image');
            $filename = 'car_' . $id . '_' . time() . '.' . $file->getClientOriginalExtension();
            $file->move(public_path('uploads'), $filename);
            $data['image'] = url('uploads/' . $filename);
        }

        DB::table('products')->where('id', $id)->update($data);
        return response()->json(['message' => 'Product Updated!']);
    }

    public function registerCustomer(Request $request)
    {
        $exists = DB::table('customers')->where('email', $request->input('email'))->first();
        if ($exists) {
            return response()->json(['error' => 'Email already registered! Please login.'], 400);
        }

        $id = DB::table('customers')->insertGetId([
            'name' => $request->input('name'),
            'email' => $request->input('email'),
            'password' => $request->input('password'),
            'created_at' => now(),
        ]);

        $customer = DB::table('customers')->where('id', $id)->first();
        return response()->json(['customer' => $customer], 200);
    }

        public function loginCustomer(Request $request)
    {
        $customer = \App\Models\Customer::where('email', $request->input('email'))
            ->where('password', $request->input('password'))
            ->first();

        if (!$customer) {
            return response()->json(['error' => 'Invalid Email or Password!'], 401);
        }

        $token = $customer->createToken('toyshop-token')->plainTextToken;

        return response()->json([
            'customer' => $customer,
            'token' => $token
        ], 200);
    }


    public function getCustomers()
    {
        return response()->json(
            DB::table('customers')->select('id', 'name', 'email', 'created_at')->orderBy('id', 'desc')->get()
        );
    }

    public function createBill(Request $request)
    {
        try {
            $items = $request->input('items');

            $id = DB::table('bills')->insertGetId([
                'customer_name' => $request->input('customer_name'),
                'customer_email' => $request->input('customer_email'),
                'items' => json_encode($items),
                'total_amount' => $request->input('total_amount'),
                'created_at' => now(),
            ]);

            foreach ($items as $item) {
                DB::table('products')
                    ->where('id', $item['id'])
                    ->decrement('stock', $item['qty']);
            }

            return response()->json(['message' => 'Order Placed!', 'bill_id' => $id], 200);
        } catch (\Exception $e) {
            return response()->json(['error' => $e->getMessage()], 500);
        }
    }

    public function getBills(Request $request)
    {
        $email = $request->query('email');
        if ($email) {
            return response()->json(
                DB::table('bills')->where('customer_email', $email)->orderBy('id', 'desc')->get()
            );
        }
        return response()->json(DB::table('bills')->orderBy('id', 'desc')->get());
    }public function deleteProduct($id)
{
    $deleted = DB::table('products')->where('id', $id)->delete();

    if (!$deleted) {
        return response()->json(['message' => 'Product not found'], 404);
    }

    return response()->json(['message' => 'Product deleted successfully'], 200);
}
public function addProduct(Request $request)
{
    $id = DB::table('products')->insertGetId([
        'name' => $request->name,
        'price' => $request->price,
        'image' => $request->image,
        'description' => $request->description,
        'stock' => $request->stock ?? 0,
    ]);

    return response()->json([
        'message' => 'Product added successfully',
        'id' => $id
    ], 201);
}


}
