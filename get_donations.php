<?php
// bloodcare-api/get_donations.php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "config.php"; // provides $pdo

$status = isset($_GET["status"]) ? trim($_GET["status"]) : "";
$page   = isset($_GET["page"]) ? max(1, intval($_GET["page"])) : 1;
$limit  = isset($_GET["limit"]) ? max(1, intval($_GET["limit"])) : 50;
$offset = ($page - 1) * $limit;

try {
    $where  = [];
    $params = [];

    if ($status !== "" && in_array($status, ["PENDING","CONFIRMED"])) {
        $where[] = "status = :status";
        $params[":status"] = $status;
    }

    $sql = "SELECT
                id,
                user_id,
                name,
                email,
                phone,
                amount,
                pan,
                address,
                reference,
                status,
                created_at
            FROM donations";

    if ($where) {
        $sql .= " WHERE " . implode(" AND ", $where);
    }

    $sql .= " ORDER BY created_at DESC
              LIMIT :limit OFFSET :offset";

    $stmt = $pdo->prepare($sql);

    foreach ($params as $k => $v) {
        $stmt->bindValue($k, $v);
    }
    $stmt->bindValue(":limit", $limit, PDO::PARAM_INT);
    $stmt->bindValue(":offset", $offset, PDO::PARAM_INT);

    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "data"    => $rows,
        "page"    => $page
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Failed to fetch donations."
    ]);
}
