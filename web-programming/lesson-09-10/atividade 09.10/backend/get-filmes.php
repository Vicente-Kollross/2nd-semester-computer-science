<?php

header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

$host = getenv('DB_HOST') ?: 'localhost';
$banco = getenv('DB_NAME') ?: 'netflix';
$user = getenv('DB_USER') ?: 'root';
$senha = getenv('DB_PASSWORD') ?: '';

try {
    $pdo = new PDO("mysql:host=$host;dbname=$banco", $user, $senha);
    $sql = $pdo->query("SELECT * FROM filmes");
    $dados = $sql->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($dados);
} catch (PDOException $e) {
    echo json_encode(["erro" => $e->getMessage()]);
}

?>