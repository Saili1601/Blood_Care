<?php
// camp-request.php

// ---- CORS + JSON headers ----
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

// Handle preflight
if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

// ---- Read JSON body from React ----
$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

if (!$data) {
    echo json_encode([
        "success" => false,
        "message" => "Invalid JSON sent from frontend."
    ]);
    exit;
}

// Fields coming from React (look at your OrganizeCamp.jsx)
$name           = trim($data["contactPerson"]   ?? "");
$organisation   = trim($data["organisation"]    ?? "");  // British spelling in React
$email          = trim($data["email"]           ?? "");
$phone          = trim($data["phone"]           ?? "");
$city           = trim($data["city"]            ?? "");
$expected       = trim($data["expectedDonors"]  ?? "");
$preferredDate  = trim($data["preferredDate"]   ?? "");
$notes          = trim($data["notes"]           ?? "");

// Basic validation
if ($name === "" || $organisation === "" || $email === "" || $phone === "" || $city === "") {
    echo json_encode([
        "success" => false,
        "message" => "Please fill all required fields."
    ]);
    exit;
}

// ---- DB connection (adjust only if your credentials are different) ----
$host = "localhost";
$user = "root";
$pass = "";
$db   = "bloodcare_db";

$mysqli = new mysqli($host, $user, $pass, $db);

if ($mysqli->connect_errno) {
    echo json_encode([
        "success" => false,
        "message" => "Database connection failed: " . $mysqli->connect_error
    ]);
    exit;
}

// IMPORTANT: column names must match your camp_requests table:
// id, name, organization, email, phone, city, preferred_date, expected_donors, message, created_at
$sql = "INSERT INTO camp_requests
        (name, organization, email, phone, city, preferred_date, expected_donors, message, created_at)
        VALUES (?,?,?,?,?,?,?,?,NOW())";

$stmt = $mysqli->prepare($sql);

if (!$stmt) {
    echo json_encode([
        "success" => false,
        "message" => "Prepare failed: " . $mysqli->error
    ]);
    $mysqli->close();
    exit;
}

$stmt->bind_param(
    "ssssssss",
    $name,
    $organisation,  // React: organisation -> DB: organization
    $email,
    $phone,
    $city,
    $preferredDate,
    $expected,
    $notes
);

if ($stmt->execute()) {
    echo json_encode([
        "success" => true,
        "message" => "Camp request saved successfully."
    ]);
} else {
    echo json_encode([
        "success" => false,
        "message" => "Insert failed: " . $stmt->error
    ]);
}

$stmt->close();
$mysqli->close();
