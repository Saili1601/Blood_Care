<?php
// bloodcare-api/get_blood_requests_debug.php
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
        throw new Exception("No PDO from config.php");
    }

    $city = isset($_GET['city']) ? trim($_GET['city']) : "";
    $group = isset($_GET['group']) ? trim($_GET['group']) : "";

    // Build query safe
    $conds = ["status = 'OPEN'"];
    $params = [];

    if ($city !== "") {
        $conds[] = "city LIKE :city";
        $params[':city'] = "%$city%";
    }

    if ($group !== "") {
        $conds[] = "blood_group = :group";
        $params[':group'] = $group;
    }

    $sql = "SELECT id, requester_id, requester_name, city, blood_group, units_needed, hospital_name, contact_phone, status, created_at
            FROM blood_requests
            WHERE " . implode(" AND ", $conds) . "
            ORDER BY created_at DESC
            LIMIT 1000";

    $stmt = $pdo->prepare($sql);
    foreach ($params as $k => $v) {
        $stmt->bindValue($k, $v);
    }
    $stmt->execute();
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode(["success" => true, "count" => count($rows), "data" => $rows], JSON_UNESCAPED_UNICODE);
} catch (Exception $e) {
    // write detailed log to server file (dev only)
    $entry = "[" . date("Y-m-d H:i:s") . "] ERROR: " . $e->getMessage() . PHP_EOL .
             "REQUEST_URI: " . ($_SERVER['REQUEST_URI'] ?? "") . PHP_EOL .
             "GET: " . json_encode($_GET) . PHP_EOL . PHP_EOL;
    file_put_contents($logFile, $entry, FILE_APPEND | LOCK_EX);

    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Server error while fetching requests. See server log.",
        "error" => $e->getMessage()
    ]);
}
