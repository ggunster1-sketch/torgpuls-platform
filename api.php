<?php
header('Content-Type: application/json; charset=utf-8');
$data = json_decode(file_get_contents('php://input'), true);
if (!$data || ($data['action'] ?? '') !== 'send_access') {
    http_response_code(400);
    echo json_encode(['ok' => false]);
    exit;
}

$fio = htmlspecialchars(trim($data['fio'] ?? 'Ученик'));
$email = filter_var(trim($data['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$pass = htmlspecialchars(trim($data['pass'] ?? ''));
$course = htmlspecialchars(trim($data['course'] ?? ''));
$cert = htmlspecialchars(trim($data['cert'] ?? ''));

if (!$email) { echo json_encode(['ok' => false]); exit; }

$subject = "=?UTF-8?B?" . base64_encode("Доступ к платформе ТОРГПУЛЬС открыт!") . "?=";
$certLine = $cert ? "<p><strong>Ваш сертификат РФ:</strong> № $cert (доступен в кабинете)</p>" : "";
$body = "<div style='font-family:Arial,sans-serif;max-width:560px;padding:20px;border:1px solid #e2e8f0;border-radius:12px;'>
  <h2 style='color:#1d4ed8;'>Здравствуйте, $fio!</h2>
  <p>Вам открыт доступ к образовательной платформе-тренажеру <strong>«ТОРГПУЛЬС»</strong>.</p>
  <p><strong>Программа:</strong> $course</p>
  <p style='background:#f1f5f9;padding:12px;border-radius:8px;'><strong>Вход в кабинет:</strong> <a href='https://torgpuls.ru'>https://torgpuls.ru</a><br><strong>Ваш Email:</strong> $email<br><strong>Пароль доступа:</strong> $pass</p>
  $certLine
  <p style='font-size:12px;color:#64748b;'>Исполнитель: Козина Анастасия Сергеевна (ИНН 253913599115) • Поддержка: support@torgpuls.ru</p>
</div>";

$headers = "MIME-Version: 1.0\r\nContent-type: text/html; charset=utf-8\r\nFrom: ТОРГПУЛЬС <support@torgpuls.ru>\r\n";
$sent = @mail($email, $subject, $body, $headers);
@file_put_contents(__DIR__ . '/users_log.txt', date('Y-m-d H:i:s') . " | $fio | $email | $pass | $course | $cert\n", FILE_APPEND);
echo json_encode(['ok' => $sent]);
