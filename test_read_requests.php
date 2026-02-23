<?php
// bloodcare-api/test_read_requests.php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=utf-8");

require_once __DIR__ . "/config.php";

try {
    if (!isset($pdo) || !($pdo instanceof PDO)) {
        throw new Exception("PDO not available from config.php");
    }

    // Very small test query (no filters). LIMIT 10 to be safe.
    $stmt = $pdo->query("SELECT id, requester_id, requester_name, city, blood_group, units_needed, status, created_at FROM blood_requests ORDER BY created_at DESC LIMIT 10");
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "count" => count($rows),
        "data" => $rows
    ], JSON_UNESCAPED_UNICODE);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Test read failed",
        "error" => $e->getMessage()
    ]);
}
