<?php
// bloodcare-api/save_camp.php
header("Content-Type: application/json");
require_once "config.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!$data) {
    http_response_code(400);
    echo json_encode(["success" => false, "error" => "Invalid JSON"]);
    exit;
}

$name             = trim($data["name"] ?? "");
$organization     = trim($data["organization"] ?? "");
$email            = trim($data["email"] ?? "");
$phone            = trim($data["phone"] ?? "");
$city             = trim($data["city"] ?? "");
$preferred_date   = trim($data["preferredDate"] ?? "");
$expected_donors  = (int)($data["expectedDonors"] ?? 0);
$message          = trim($data["message"] ?? "");

// basic validation
if ($name === "" || $organization === "" || $email === "") {
    http_response_code(422);
    echo json_encode(["success" => false, "error" => "Name, organization and email are required."]);
    exit;
}

try {
    $stmt = $pdo->prepare("
        INSERT INTO camp_requests
        (name, organization, email, phone, city, preferred_date, expected_donors, message)
        VALUES
        (:name, :organization, :email, :phone, :city, :preferred_date, :expected_donors, :message)
    ");

    $stmt->execute([
        ":name"            => $name,
        ":organization"    => $organization,
        ":email"           => $email,
        ":phone"           => $phone,
        ":city"            => $city,
        ":preferred_date"  => $preferred_date ?: null,
        ":expected_donors" => $expected_donors,
        ":message"         => $message,
    ]);

    echo json_encode(["success" => true]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "error" => "Failed to save camp request"]);
}
