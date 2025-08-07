<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AuthController extends Controller
{
    public function authenticate()
    {
        //echo "Authentication logic goes here";
        $validator = \Validator::make(request()->all(), [
            'email' => 'required|email',
            'password' => 'required|string|min:8',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $credentials = request(['email', 'password']);

        if (!\Auth::attempt($credentials)) {
            return response()->json(['error' => 'Unauthorized'], 401);
        }

        $user = \Auth::user();
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'id' => $user->id,
            'status' => 'success',
            'message' => 'Authentication successful'
        ]);
    }

    public function logout()
    {
        \Auth::user()->tokens()->delete();
        return response()->json([
            'message' => 'Logged out successfully',
            'status' => 'success'

        ]);
    }
}
