<?php
// bloodcare-api/save_contact_debug.php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once "config.php"; // must set $pdo (PDO object)

// read JSON
$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

if (!$data) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid JSON body"]);
    exit;
}

$name = isset($data['name']) ? trim($data['name']) : '';
$email = isset($data['email']) ? trim($data['email']) : '';
$message = isset($data['message']) ? trim($data['message']) : '';
$user_id = isset($data['user_id']) ? trim($data['user_id']) : null;

if ($name === '' || $email === '' || $message === '') {
    http_response_code(422);
    echo json_encode(["success" => false, "message" => "Please provide name, email and message."]);
    exit;
}

$ip_address = $_SERVER['REMOTE_ADDR'] ?? '';
$user_agent = $_SERVER['HTTP_USER_AGENT'] ?? '';

$logFile = __DIR__ . "/save_contact_error.log";

try {
    $sql = "INSERT INTO contact_messages (user_id, name, email, message, ip_address, user_agent, created_at)
            VALUES (:user_id, :name, :email, :message, :ip_address, :user_agent, NOW())";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ":user_id" => $user_id ?: null,
        ":name" => $name,
        ":email" => $email,
        ":message" => $message,
        ":ip_address" => $ip_address,
        ":user_agent" => $user_agent
    ]);

    echo json_encode(["success" => true, "message" => "Saved"]);
} catch (Exception $e) {
    // append error details to a local log for debugging
    $err = "[" . date("Y-m-d H:i:s") . "] ERROR: " . $e->getMessage() . PHP_EOL;
    $err .= "Request JSON: " . $raw . PHP_EOL . PHP_EOL;
    file_put_contents($logFile, $err, FILE_APPEND | LOCK_EX);

    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Server error while saving message."]);
}
