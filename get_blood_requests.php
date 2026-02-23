<?php
// bloodcare-api/get_blood_requests.php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$logFile = __DIR__ . "/debug_requests.log";

try {
    require_once __DIR__ . "/config.php";

    if (!isset($pdo) || !($pdo instanceof PDO)) {
        throw new Exception("PDO not available from config.php");
    }

    // Inputs
    $city  = isset($_GET['city']) ? trim($_GET['city']) : "";
    $group = isset($_GET['group']) ? trim($_GET['group']) : "";

    $page  = isset($_GET['page']) ? max(1, intval($_GET['page'])) : 1;
    $limit = isset($_GET['limit']) ? max(1, intval($_GET['limit'])) : 10;
    $offset = ($page - 1) * $limit;

    // Build where clause (only OPEN requests)
    $where = ["status = 'OPEN'"];
    $params = [];

    if ($city !== "") {
        $where[] = "city LIKE :city";
        $params[':city'] = "%$city%";
    }
    if ($group !== "") {
        $where[] = "blood_group = :group";
        $params[':group'] = $group;
    }

    // SELECT only columns that actually exist in blood_requests
    $sql = "SELECT
                id,
                requester_id,
                requester_name,
                city,
                blood_group,
                units_needed,
                hospital_name,
                status,
                created_at
            FROM blood_requests";

    if (count($where) > 0) {
        $sql .= " WHERE " . implode(" AND ", $where);
    }

    $sql .= " ORDER BY created_at DESC
              LIMIT :limit OFFSET :offset";

    $stmt = $pdo->prepare($sql);

    foreach ($params as $k => $v) {
        $stmt->bindValue($k, $v);
    }
    $stmt->bindValue(':limit', (int)$limit, PDO::PARAM_INT);
    $stmt->bindValue(':offset', (int)$offset, PDO::PARAM_INT);

    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "page" => $page,
        "count" => count($rows),
        "data" => $rows
    ], JSON_UNESCAPED_UNICODE);

} catch (Exception $e) {
    $logEntry  = "[" . date("Y-m-d H:i:s") . "] ERROR: " . $e->getMessage() . PHP_EOL;
    $logEntry .= "REQUEST_URI: " . ($_SERVER['REQUEST_URI'] ?? '') . PHP_EOL;
    $logEntry .= "GET: " . json_encode($_GET) . PHP_EOL;
    if (isset($stmt) && $stmt instanceof PDOStatement) {
        $logEntry .= "PDO errorInfo: " . json_encode($stmt->errorInfo()) . PHP_EOL;
    }
    $logEntry .= PHP_EOL;
    file_put_contents($logFile, $logEntry, FILE_APPEND | LOCK_EX);

    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Server error while fetching requests. Check server log.",
        "error" => $e->getMessage()
    ]);
}
