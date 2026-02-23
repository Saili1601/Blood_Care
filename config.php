<?php
// bloodcare-api/config.php - edit DB credentials for your setup
$host = '127.0.0.1';
$db   = 'bloodcare_db';
$user = 'root';          // XAMPP default
$pass = '';              // XAMPP default (empty) — update if you set a password
$charset = 'utf8mb4';

$dsn = "mysql:host=$host;dbname=$db;charset=$charset";
$options = [
    PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION, // important for debugging
    PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    PDO::ATTR_EMULATE_PREPARES   => false,
];

try {
    $pdo = new PDO($dsn, $user, $pass, $options);
} catch (PDOException $e) {
    // log connection error to file and exit
    file_put_contents(__DIR__ . "/config_error.log", "[".date("Y-m-d H:i:s")."] DB connect error: ".$e->getMessage().PHP_EOL, FILE_APPEND|LOCK_EX);
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Database connection failed."]);
    exit;
}
