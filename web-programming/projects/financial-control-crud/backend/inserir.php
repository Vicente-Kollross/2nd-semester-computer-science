<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
  http_response_code(405);
  echo json_encode(["erro" => "Metodo nao permitido"]);
  exit;
}

$dados = json_decode(file_get_contents("php://input"), true);

if (
  empty($dados["descricao"]) ||
  !is_numeric($dados["valor"] ?? null) || $dados["valor"] <= 0 ||
  !in_array($dados["tipo"] ?? "", ["entrada", "saida"]) ||
  empty($dados["categoria"]) ||
  empty($dados["data"])
) {
  http_response_code(400);
  echo json_encode(["erro" => "Dados invalidos"]);
  exit;
}

try {
  require "config.php";
  $sql = $pdo->prepare("INSERT INTO transacoes (descricao, valor, tipo, categoria, data) VALUES (?, ?, ?, ?, ?)");
  $sql->execute([$dados["descricao"], $dados["valor"], $dados["tipo"], $dados["categoria"], $dados["data"]]);

  http_response_code(201);
  echo json_encode(["status" => "success", "id" => $pdo->lastInsertId()]);
} catch (PDOException $e) {
  http_response_code(500);
  echo json_encode(["erro" => "Falha ao salvar"]);
}
