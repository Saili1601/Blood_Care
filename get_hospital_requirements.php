<?php
// bloodcare-api/get_hospital_requirements.php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "config.php"; // this should create $pdo (PDO connection)

// Filters
$city  = isset($_GET["city"])  ? trim($_GET["city"])  : "";
$group = isset($_GET["group"]) ? trim($_GET["group"]) : "";

// Pagination
$page  = isset($_GET["page"]) ? max(1, intval($_GET["page"])) : 1;
$limit = isset($_GET["limit"]) ? max(1, intval($_GET["limit"])) : 5; // 5 per page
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

    $sql = "SELECT 
                id,
                hospital_name,
                city,
                blood_group,
                units_needed,
                urgency,
                contact_phone,
                address,
                last_updated
            FROM hospital_requirements";

    if (count($where) > 0) {
        $sql .= " WHERE " . implode(" AND ", $where);
    }

    $sql .= " ORDER BY 
                CASE 
                    WHEN urgency = 'High' THEN 1
                    WHEN urgency = 'Medium' THEN 2
                    ELSE 3
                END,
                last_updated DESC
              LIMIT :limit OFFSET :offset";

    $stmt = $pdo->prepare($sql);

    foreach ($params as $key => $val) {
        $stmt->bindValue($key, $val);
    }
    $stmt->bindValue(":limit", $limit, PDO::PARAM_INT);
    $stmt->bindValue(":offset", $offset, PDO::PARAM_INT);

    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // has_more: if we got less than limit, probably no more pages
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
        "message" => "Failed to fetch hospital data"
    ]);
}
