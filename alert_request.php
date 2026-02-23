<?php
// bloodcare-api/alert_request.php
header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit();
}

// 1. DB connection (same as your other PHP files)
$host = "localhost";
$db   = "bloodcare_db";
$user = "root";
$pass = ""; // XAMPP default

try {
    $pdo = new PDO("mysql:host=$host;dbname=$db;charset=utf8mb4", $user, $pass);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Database connection failed: " . $e->getMessage()
    ]);
    exit();
}

// 2. Read JSON body
$input = json_decode(file_get_contents("php://input"), true);

$name        = trim($input["name"] ?? "");
$email       = trim($input["email"] ?? "");
$phone       = trim($input["phone"] ?? "");
$city        = trim($input["city"] ?? "");
$bloodGroup  = trim($input["blood_group"] ?? "");

// Basic validation
if ($name === "" || $email === "" || $city === "" || $bloodGroup === "") {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Name, email, city and blood group are required."
    ]);
    exit();
}

try {
    $stmt = $pdo->prepare("
        INSERT INTO alert_requests (name, email, phone, city, blood_group)
        VALUES (:name, :email, :phone, :city, :blood_group)
    ");

    $stmt->execute([
        ":name"        => $name,
        ":email"       => $email,
        ":phone"       => $phone,
        ":city"        => $city,
        ":blood_group" => $bloodGroup
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Alert request saved. Our team will contact you when matching blood is available."
    ]);
} catch (PDOException $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Failed to save alert request: " . $e->getMessage()
    ]);
}
