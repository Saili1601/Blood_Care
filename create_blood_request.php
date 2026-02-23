<?php
// bloodcare-api/create_blood_request.php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "config.php"; // provides $pdo

$input = json_decode(file_get_contents("php://input"), true);

if (!$input) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Invalid JSON body",
    ]);
    exit;
}

$requesterId   = isset($input["requester_id"])   ? trim($input["requester_id"])   : "";
$requesterName = isset($input["requester_name"]) ? trim($input["requester_name"]) : "";
$city          = isset($input["city"])          ? trim($input["city"])          : "";
$bloodGroup    = isset($input["blood_group"])   ? trim($input["blood_group"])   : "";
$unitsNeeded   = isset($input["units_needed"])  ? (int)$input["units_needed"]   : 0;
$hospitalName  = isset($input["hospital_name"]) ? trim($input["hospital_name"]) : "";

// simple validation
if ($requesterName === "" || $city === "" || $bloodGroup === "" || $unitsNeeded <= 0) {
    http_response_code(422);
    echo json_encode([
        "success" => false,
        "message" => "Please provide name, city, blood group and valid units_needed.",
    ]);
    exit;
}

try {
    $sql = "INSERT INTO blood_requests
                (requester_id, requester_name, city, blood_group, units_needed, hospital_name, status, created_at)
            VALUES
                (:requester_id, :requester_name, :city, :blood_group, :units_needed, :hospital_name, 'OPEN', NOW())";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ":requester_id"   => $requesterId,
        ":requester_name" => $requesterName,
        ":city"           => $city,
        ":blood_group"    => $bloodGroup,
        ":units_needed"   => $unitsNeeded,
        ":hospital_name"  => $hospitalName,
    ]);

    echo json_encode([
        "success" => true,
        "message" => "Blood request created.",
        "request_id" => $pdo->lastInsertId(),
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Failed to save blood request.",
    ]);
}
