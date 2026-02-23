<?php
// bloodcare-api/get_open_requests.php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(200);
    exit;
}

require_once "config.php"; // must set $pdo

$city  = isset($_GET['city']) ? trim($_GET['city']) : '';
$group = isset($_GET['group']) ? trim($_GET['group']) : '';
$limit = isset($_GET['limit']) ? intval($_GET['limit']) : 50;

try {
    $where = ["status = 'OPEN'"];
    $params = [];

    if ($city !== '') {
        // case-insensitive search using LIKE
        $where[] = "city LIKE :city";
        $params[':city'] = "%".$city."%";
    }

    if ($group !== '') {
        $where[] = "blood_group = :group";
        $params[':group'] = $group;
    }

    $sql = "SELECT id, requester_id, requester_name, city, blood_group, units_needed, hospital_name, status, created_at
            FROM blood_requests
            WHERE " . implode(" AND ", $where) . "
            ORDER BY created_at DESC
            LIMIT :limit";

    $stmt = $pdo->prepare($sql);
    foreach ($params as $k=>$v) $stmt->bindValue($k, $v);
    $stmt->bindValue(':limit', $limit, PDO::PARAM_INT);
    $stmt->execute();

    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'data' => $rows,
    ]);

} catch (Exception $e) {
    http_response_code(500);
    // optional: log to file for debugging
    file_put_contents(__DIR__.'/get_open_requests_error.log', "[".date('Y-m-d H:i:s')."] ".$e->getMessage().PHP_EOL, FILE_APPEND);
    echo json_encode(['success'=>false,'message'=>'Server error']);
}
