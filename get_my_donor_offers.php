<?php
// bloodcare-api/get_my_donor_offers.php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "config.php"; // must set up $pdo (PDO connection)

$requesterId = isset($_GET["requester_id"]) ? intval($_GET["requester_id"]) : 0;

if ($requesterId <= 0) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Missing or invalid requester_id",
    ]);
    exit;
}

try {
    $sql = "SELECT
                di.id              AS interest_id,
                di.donor_id,
                di.donor_name,
                di.donor_email,
                di.donor_city,
                di.donor_blood_group,
                di.status          AS interest_status,
                di.created_at      AS interest_created_at,
                br.id              AS request_id,
                br.requester_name,
                br.city            AS request_city,
                br.blood_group     AS request_blood_group,
                br.units_needed,
                br.hospital_name,
                br.status          AS request_status,
                br.created_at      AS request_created_at
            FROM donor_interests di
            JOIN blood_requests br
                ON di.requirement_id = br.id
            WHERE br.requester_id = :requester_id
            ORDER BY di.created_at DESC";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([":requester_id" => $requesterId]);

    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "data"    => $rows,
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Failed to fetch donor offers",
    ]);
}
