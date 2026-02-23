<?php
// bloodcare-api/update_donation_status.php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "config.php"; // $pdo

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

if (!$data) {
    http_response_code(400);
    echo json_encode(["success" => false, "message" => "Invalid JSON"]);
    exit;
}

$id     = isset($data["id"]) ? intval($data["id"]) : 0;
$status = isset($data["status"]) ? trim($data["status"]) : "";

if ($id <= 0 || !in_array($status, ["PENDING", "CONFIRMED"])) {
    http_response_code(422);
    echo json_encode(["success" => false, "message" => "Invalid id or status"]);
    exit;
}

try {
    $sql = "UPDATE donations SET status = :status WHERE id = :id";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ":status" => $status,
        ":id"     => $id
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Donation status updated."
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Failed to update donation."
    ]);
}
