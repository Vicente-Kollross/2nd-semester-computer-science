<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
  http_response_code(200);
  exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
  http_response_code(405);
  echo json_encode(["erro" => "Metodo nao permitido"]);
  exit;
}

try {
  require "config.php";
  $sql = $pdo->query("SELECT * FROM transacoes WHERE ativo = 1 ORDER BY data DESC, id DESC");
  $dados = $sql->fetchAll(PDO::FETCH_ASSOC);
  echo json_encode($dados);
} catch (PDOException $e) {
  http_response_code(500);
  echo json_encode(["erro" => "Falha ao listar"]);
}
