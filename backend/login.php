<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$conn = new mysqli("localhost", "root", "", "ecommerce");
if ($conn->connect_error) {
    die(json_encode(["success" => false, "message" => "DB connection failed."]));
}

$data = json_decode(file_get_contents("php://input"), true);
$name = trim($data["name"]);
$password = $data["password"];

if (!$name || !$password) {
    echo json_encode(["success" => false, "message" => "All fields required."]);
    exit;
}

// Fetch user by name
$stmt = $conn->prepare("SELECT id, name, password FROM users WHERE name = ?");
$stmt->bind_param("s", $name);
$stmt->execute();
$result = $stmt->get_result();
$user = $result->fetch_assoc();

if ($user && password_verify($password, $user["password"])) {
    echo json_encode(["success" => true, "message" => "Login successful!", "user" => $user["name"]]);
} else {
    echo json_encode(["success" => false, "message" => "Invalid credentials."]);
}
?>