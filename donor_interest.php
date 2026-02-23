<?php
// bloodcare-api/donor_interest.php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

require_once "config.php";

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);
if (!$data) {
    http_response_code(400);
    echo json_encode(['success'=>false,'message'=>'Invalid JSON']);
    exit;
}

$donor_id = $data['donor_id'] ?? null;
$donor_name = trim($data['donor_name'] ?? '');
$donor_email = trim($data['donor_email'] ?? '');
$donor_city = trim($data['donor_city'] ?? '');
$donor_blood_group = trim($data['donor_blood_group'] ?? '');
$requirement_id = $data['requirement_id'] ?? null;

if (!$requirement_id || !$donor_name) {
    http_response_code(422);
    echo json_encode(['success'=>false,'message'=>'Missing fields']);
    exit;
}

try {
    $sql = "INSERT INTO donor_interests
            (donor_id, donor_name, donor_email, donor_city, donor_blood_group, requirement_id, status, created_at, updated_at)
            VALUES
            (:donor_id, :donor_name, :donor_email, :donor_city, :donor_blood_group, :requirement_id, 'PENDING', NOW(), NOW())";
    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ':donor_id' => $donor_id,
        ':donor_name' => $donor_name,
        ':donor_email' => $donor_email,
        ':donor_city' => $donor_city,
        ':donor_blood_group' => $donor_blood_group,
        ':requirement_id' => $requirement_id
    ]);

    echo json_encode(['success'=>true,'message'=>'Donor interest recorded']);
} catch (Exception $e) {
    file_put_contents(__DIR__.'/donor_interest_error.log', "[".date('Y-m-d H:i:s')."] ".$e->getMessage()." JSON: ".$raw.PHP_EOL, FILE_APPEND);
    http_response_code(500);
    echo json_encode(['success'=>false,'message'=>'Server error']);
}
