<?php
// bloodcare-api/save_join.php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

// load DB connection (must set $pdo)
require_once "config.php";

// debug log file path
$logFile = __DIR__ . "/save_join_error.log";

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

if (!$data) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid JSON body"]);
    exit;
}

// fields
$user_id = isset($data['user_id']) && $data['user_id'] !== "" ? $data['user_id'] : null;
$name = isset($data['name']) ? trim($data['name']) : '';
$email = isset($data['email']) ? trim($data['email']) : '';
$phone = isset($data['phone']) ? trim($data['phone']) : '';
$city = isset($data['city']) ? trim($data['city']) : '';
$role = isset($data['role']) ? trim($data['role']) : '';
$message = isset($data['message']) ? trim($data['message']) : '';

if ($name === '' || $email === '') {
    http_response_code(422);
    echo json_encode(["success" => false, "message" => "Name and email are required."]);
    exit;
}

try {
    // make sure table join_requests exists. columns used below:
    // id, user_id, name, email, phone, city, role, message, created_at
    $sql = "INSERT INTO join_requests
            (user_id, name, email, phone, city, role, message, created_at)
            VALUES
            (:user_id, :name, :email, :phone, :city, :role, :message, NOW())";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ":user_id" => $user_id,
        ":name"    => $name,
        ":email"   => $email,
        ":phone"   => $phone,
        ":city"    => $city,
        ":role"    => $role,
        ":message" => $message
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Join request saved. Thank you!"
    ]);
} catch (Exception $e) {
    // log details to file
    $err = "[".date("Y-m-d H:i:s")."] Save join error: ".$e->getMessage()."\n";
    $err .= "Request JSON: ".$raw."\n\n";
    file_put_contents($logFile, $err, FILE_APPEND | LOCK_EX);

    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Server error while saving request."]);
}
