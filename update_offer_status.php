<?php
// bloodcare-api/update_offer_status.php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "config.php";  // $pdo

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

$offerId = isset($data["offer_id"]) ? intval($data["offer_id"]) : 0;
$status  = isset($data["status"]) ? trim($data["status"]) : "";

if ($offerId <= 0 || !in_array($status, ["accepted", "rejected"])) {
    echo json_encode([
        "success" => false,
        "message" => "Invalid offer id or status"
    ]);
    exit;
}

try {
    $stmt = $pdo->prepare("
        UPDATE donor_interests
        SET status = :status
        WHERE id = :id
    ");
    $stmt->bindValue(":status", $status);
    $stmt->bindValue(":id", $offerId, PDO::PARAM_INT);
    $stmt->execute();

    echo json_encode([
        "success" => true,
        "message" => "Offer status updated"
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Failed to update status"
    ]);
}
