<?php
require_once "db.php";
header("Content-Type: application/json");

$input = json_decode(file_get_contents("php://input"), true);

$offer_id = $input['offer_id'] ?? null;
$requester_id = $input['requester_id'] ?? null;

if (!$offer_id || !$requester_id) {
    echo json_encode([
        "success" => false,
        "message" => "Missing offer_id or requester_id"
    ]);
    exit;
}

try {
    // 1. Validate this offer belongs to a request created by this requester
    $stmt = $pdo->prepare("
        SELECT di.requirement_id, br.requester_id
        FROM donor_interests di
        JOIN blood_requests br ON br.id = di.requirement_id
        WHERE di.id = ?
    ");
    $stmt->execute([$offer_id]);
    $row = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$row || $row['requester_id'] != $requester_id) {
        echo json_encode([
            "success" => false,
            "message" => "Unauthorized request"
        ]);
        exit;
    }

    // 2. Accept the donor
    $stmt = $pdo->prepare("UPDATE donor_interests SET status='ACCEPTED' WHERE id=?");
    $stmt->execute([$offer_id]);

    echo json_encode([
        "success" => true,
        "message" => "Donor offer accepted"
    ]);
} catch (Exception $e) {
    echo json_encode([
        "success" => false,
        "message" => "Error accepting offer",
        "error" => $e->getMessage()
    ]);
}
