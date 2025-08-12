<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

// DB connection
$conn = new mysqli("localhost", "root", "", "ecommerce");
if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "DB connection failed."]));
}


ini_set('display_errors', 1);
error_reporting(E_ALL);
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");


// Get POST data
$data = json_decode(file_get_contents("php://input"), true);
$name = trim($data["name"]);
$email = trim($data["email"]);
$password = $data["password"];

if (!$name || !$email || !$password) {
    echo json_encode(["success" => false, "message" => "All fields required."]);
    exit;
}

// Check if user exists
$check = $conn->prepare("SELECT id FROM users WHERE email = ?");
$check->bind_param("s", $email);
$check->execute();
$check->store_result();

if ($check->num_rows > 0) {
    echo json_encode(["success" => false, "message" => "User already exists."]);
} else {
    $hashed = password_hash($password, PASSWORD_DEFAULT);
    $stmt = $conn->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
    $stmt->bind_param("sss", $name, $email, $hashed);
    $stmt->execute();
    echo json_encode(["success" => true, "message" => "Registration successful!"]);
}
?>