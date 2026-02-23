<?php
// bloodcare-api/save_donation.php

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "config.php"; // provides $pdo

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

if (!$data) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Invalid JSON body",
    ]);
    exit;
}

$name     = trim($data["name"]     ?? "");
$email    = trim($data["email"]    ?? "");
$phone    = trim($data["phone"]    ?? "");
$amount   = (float)($data["amount"] ?? 0);
$pan      = trim($data["pan"]      ?? "");
$address  = trim($data["address"]  ?? "");
$reference= trim($data["reference"]?? "");
$user_id  = trim($data["user_id"]  ?? "");

if ($name === "" || $email === "" || $amount <= 0) {
    http_response_code(422);
    echo json_encode([
        "success" => false,
        "message" => "Please enter name, email and a valid amount.",
    ]);
    exit;
}

try {
    $sql = "INSERT INTO donations
            (user_id, name, email, phone, amount, pan, address, reference, status, created_at)
            VALUES
            (:user_id, :name, :email, :phone, :amount, :pan, :address, :reference, 'PENDING', NOW())";

    $stmt = $pdo->prepare($sql);
    $stmt->execute([
        ":user_id"   => $user_id !== "" ? $user_id : null,
        ":name"      => $name,
        ":email"     => $email,
        ":phone"     => $phone,
        ":amount"    => $amount,
        ":pan"       => $pan,
        ":address"   => $address,
        ":reference" => $reference,
    ]);

    echo json_encode([
        "success"     => true,
        "message"     => "Donation pledge saved.",
        "donation_id" => $pdo->lastInsertId(),
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Server error while saving donation.",
    ]);
}
