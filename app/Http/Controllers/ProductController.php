<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProductController extends Controller
{
    public function index()
    {
        $products = Product::latest()->get();

        return Inertia::render('Home', [
            'products' => $products
        ]);
    }

    public function create()
    {
        return Inertia::render('CreateProduct');
    }

    public function store(Request $request)
    {
        Product::create([
            'store_id' => 1,
            'name' => $request->name,
            'price' => $request->price,
            'description' => $request->description,
            'condition' => 'good'
        ]);

        return redirect('/');
    }
}