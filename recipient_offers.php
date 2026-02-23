<?php
// bloodcare-api/recipient_offers.php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "config.php";   // $pdo

$email = isset($_GET["email"]) ? trim($_GET["email"]) : "";

if ($email === "") {
    echo json_encode([
        "success" => false,
        "message" => "Recipient email is required"
    ]);
    exit;
}

try {
    /**
     * Example schema (adjust column names to match your tables):
     * blood_requests: id, recipient_email, city, blood_group, ...
     * donor_interests: id, blood_request_id, donor_name, donor_email,
     *                  donor_phone, city, blood_group, units, status, created_at
     */
    $sql = "
        SELECT di.id,
               di.blood_request_id,
               di.donor_name,
               di.donor_email,
               di.donor_phone,
               di.city,
               di.blood_group,
               di.units,
               di.status,
               di.created_at
        FROM donor_interests di
        JOIN blood_requests br ON di.blood_request_id = br.id
        WHERE br.recipient_email = :email
        ORDER BY di.created_at DESC
    ";

    $stmt = $pdo->prepare($sql);
    $stmt->bindValue(":email", $email);
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "data"    => $rows
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Failed to fetch donor offers"
    ]);
}
