<?php
// bloodcare-api/admin_donor_interests.php
// Return recent blood requests for donors (filtered by city + blood group)

header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "config.php"; // must create $pdo (PDO connection)

// Filters coming from donor dashboard
$city  = isset($_GET["city"])  ? trim($_GET["city"])  : "";
$group = isset($_GET["group"]) ? trim($_GET["group"]) : "";

// Pagination (optional – for now donors will usually get only few)
$page  = isset($_GET["page"]) ? max(1, intval($_GET["page"])) : 1;
$limit = isset($_GET["limit"]) ? max(1, intval($_GET["limit"])) : 10;
$offset = ($page - 1) * $limit;

try {
    $where = [];
    $params = [];

    if ($city !== "") {
        $where[] = "city LIKE :city";
        $params[":city"] = "%" . $city . "%";
    }

    if ($group !== "") {
        $where[] = "blood_group = :group";
        $params[":group"] = $group;
    }

    // Basic query – adjust column names if your table is different
    $sql = "SELECT 
                id,
                name,
                email,
                phone,
                city,
                blood_group,
                units,
                urgency,
                created_at
            FROM blood_requests";

    if (!empty($where)) {
        $sql .= " WHERE " . implode(" AND ", $where);
    }

    // Most urgent + most recent first
    $sql .= " ORDER BY 
                CASE 
                    WHEN urgency = 'High' THEN 1
                    WHEN urgency = 'Medium' THEN 2
                    ELSE 3
                END,
                created_at DESC
              LIMIT :limit OFFSET :offset";

    $stmt = $pdo->prepare($sql);

    foreach ($params as $key => $value) {
        $stmt->bindValue($key, $value);
    }
    $stmt->bindValue(":limit", $limit, PDO::PARAM_INT);
    $stmt->bindValue(":offset", $offset, PDO::PARAM_INT);

    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    $hasMore = count($rows) === $limit;

    echo json_encode([
        "success"  => true,
        "data"     => $rows,
        "page"     => $page,
        "has_more" => $hasMore
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Failed to fetch blood requests",
        // "error"   => $e->getMessage() // uncomment only for debugging
    ]);
}
