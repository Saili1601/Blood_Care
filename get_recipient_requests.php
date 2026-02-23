<?php
require_once "db.php";   // adjust if your DB file name is different
header("Content-Type: application/json");

$requester_id = $_GET['requester_id'] ?? null;

if (!$requester_id) {
    echo json_encode([
        "success" => false,
        "message" => "Missing requester_id"
    ]);
    exit;
}

try {
    $stmt = $pdo->prepare("
        SELECT id, requester_id, requester_name, city, blood_group, units_needed,
               hospital_name, status, created_at
        FROM blood_requests
        WHERE requester_id = ?
        ORDER BY created_at DESC
    ");
    $stmt->execute([$requester_id]);
    $data = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "data" => $data
    ]);
} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => "DB error",
        "error" => $e->getMessage()
    ]);
}
