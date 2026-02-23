<?php
// bloodcare-api/get_recipient_offers.php
// Returns donor_interests for a recipient's requests
// Place in bloodcare-api/ and ensure config.php is correct

// CORS + preflight
$allowedOrigin = 'http://localhost:5173';
header("Access-Control-Allow-Origin: $allowedOrigin");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    // Preflight
    http_response_code(200);
    exit;
}

require_once "config.php"; // provides $pdo (PDO)

// simple logger
$logFile = __DIR__ . "/get_recipient_offers_error.log";

try {
    // parse params
    $requester_id  = isset($_GET['requester_id']) ? trim($_GET['requester_id']) : null;
    $requester_key = isset($_GET['requester_key']) ? trim($_GET['requester_key']) : null;

    if (!$requester_id && !$requester_key) {
        http_response_code(400);
        echo json_encode([
            "success" => false,
            "message" => "Provide requester_id or requester_key"
        ]);
        exit;
    }

    // Build query:
    // We want donor_interests rows joined to blood_requests so we can show donor + request info
    $baseSql = "
        SELECT
            di.id,
            di.donor_id,
            di.donor_name,
            di.donor_email,
            di.donor_city,
            di.donor_blood_group,
            di.requirement_id,
            di.status AS donor_status,
            di.created_at AS donor_created_at,

            br.id AS request_id,
            br.requester_id,
            br.requester_name,
            br.city,
            br.blood_group,
            br.units_needed,
            br.hospital_name,
            br.status AS request_status,
            br.created_at AS request_created_at

        FROM donor_interests di
        JOIN blood_requests br ON di.requirement_id = br.id
    ";

    $params = [];

    if ($requester_id) {
        // numeric id preferred
        if (!ctype_digit((string)$requester_id)) {
            // if not numeric, abort with helpful message
            http_response_code(400);
            echo json_encode([
                "success" => false,
                "message" => "requester_id must be numeric"
            ]);
            exit;
        }

        $baseSql .= " WHERE br.requester_id = :requester_id";
        $params[':requester_id'] = (int)$requester_id;
    } else {
        // fallback: match by requester_name or requester_email if your system stored that
        // This is less reliable — change as needed.
        $baseSql .= " WHERE (br.requester_name = :rkey OR br.requester_name LIKE :rkey_like)";
        $params[':rkey'] = $requester_key;
        $params[':rkey_like'] = '%' . $requester_key . '%';
    }

    $baseSql .= " ORDER BY di.created_at DESC, br.created_at DESC LIMIT 100";

    $stmt = $pdo->prepare($baseSql);
    $stmt->execute($params);
    $rows = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        "success" => true,
        "data" => $rows
    ]);
    exit;
} catch (Exception $e) {
    $err = "[".date("Y-m-d H:i:s")."] ERROR: ".$e->getMessage()."\n";
    $err .= "REQUEST_URI: ".$_SERVER['REQUEST_URI']."\n";
    $err .= "GET: ".json_encode($_GET)."\n\n";
    file_put_contents($logFile, $err, FILE_APPEND | LOCK_EX);

    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Server error while fetching donor offers. Check server log."
    ]);
    exit;
}
