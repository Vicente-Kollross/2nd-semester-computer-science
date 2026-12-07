<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'DELETE') {
  http_response_code(405);
  echo json_encode(["erro" => "Metodo nao permitido"]);
  exit;
}

$dados = json_decode(file_get_contents("php://input"), true);

if (!is_numeric($dados["id"] ?? null)) {
  http_response_code(400);
  echo json_encode(["erro" => "Dados invalidos"]);
  exit;
}

try {
  require "config.php";
  $sql = $pdo->prepare("UPDATE transacoes SET ativo = 0 WHERE id = ?");
  $sql->execute([$dados["id"]]);

  echo json_encode(["status" => "success"]);
} catch (PDOException $e) {
  http_response_code(500);
  echo json_encode(["erro" => "Falha ao excluir"]);
}
