<?php
header('Content-Type: application/json; charset=utf-8');
$data = json_decode(file_get_contents('php://input'), true);
if (!$data || empty($data['action'])) { http_response_code(400); echo json_encode(['ok' => false]); exit; }

$act = $data['action'];
$fio = htmlspecialchars(trim($data['fio'] ?? 'Ученик'));
$email = filter_var(trim($data['email'] ?? ''), FILTER_VALIDATE_EMAIL);
$pass = htmlspecialchars(trim($data['pass'] ?? ''));
$course = htmlspecialchars(trim($data['course'] ?? ''));
$price = htmlspecialchars(trim((string)($data['price'] ?? '')));
$cert = htmlspecialchars(trim($data['cert'] ?? ''));
$dt = htmlspecialchars(trim($data['dt'] ?? date('d.m.Y')));

$adminMail = 'support@torgpuls.ru';
$headers = "MIME-Version: 1.0\r\nContent-type: text/html; charset=utf-8\r\nFrom: ТОРГПУЛЬС <support@torgpuls.ru>\r\n";
$encSubj = fn($s) => "=?UTF-8?B?" . base64_encode($s) . "?=";

if ($act === 'paid_access' && $email) {
    $bodyStudent = "<div style='font-family:Arial,sans-serif;max-width:600px;padding:22px;border:1px solid #e2e8f0;border-radius:12px;color:#0f172a;'>
      <h2 style='color:#1d4ed8;'>Здравствуйте, $fio! Доступ к школе «ТОРГПУЛЬС» открыт</h2>
      <p>Благодарим за оплату программы <strong>«{$course}»</strong> ($price ₽). Фискальный чек (422-ФЗ) направлен отдельным письмом от платежного оператора.</p>
      <div style='background:#f1f5f9;padding:14px;border-radius:8px;margin:14px 0;'>
        <strong>Вход в кабинет:</strong> <a href='https://torgpuls.ru'>https://torgpuls.ru</a><br>
        <strong>Логин (Email):</strong> $email<br><strong>Пароль доступа:</strong> $pass
      </div>
      <div style='border:1px solid #cbd5e1;padding:14px;border-radius:8px;font-size:12px;background:#f8fafc;'>
        <strong>ПЕРСОНАЛЬНЫЙ АКТ-ДОГОВОР ОФЕРТЫ № TP-$dt</strong><br>
        Исполнитель: Козина Анастасия Сергеевна (плательщик НПД, ИНН 253913599115).<br>
        Заказчик: $fio ($email). Программа: «{$course}», стоимость: $price ₽.<br>
        Лицензия на ПО-тренажер (70%) предоставлена в полном объеме с момента отправки пароля. Подписано простой электронной подписью Сторон ($dt).
      </div></div>";
    @mail($email, $encSubj("Доступ и подписанный договор: ТОРГПУЛЬС"), $bodyStudent, $headers);
    @mail($adminMail, $encSubj("💰 Новая оплата: $fio ($price ₽)"), "Ученик: $fio ($email)<br>Курс: $course ($price ₽)<br>Пароль: $pass<br>Дата: $dt", $headers);
    @file_put_contents(__DIR__ . '/users_log.txt', "$dt | PAID | $fio | $email | $pass | $course | $price\n", FILE_APPEND);
    echo json_encode(['ok' => true]); exit;
}
if ($act === 'cert_issued' && $email && $cert) {
    $bodyCert = "<div style='font-family:Arial,sans-serif;max-width:600px;padding:24px;border:3px solid #1e3a8a;border-radius:12px;color:#0f172a;'>
      <p style='font-size:11px;font-weight:bold;color:#1d4ed8;'>ОНЛАЙН-ШКОЛА «ТОРГПУЛЬС» • ОФИЦИАЛЬНЫЙ РЕЕСТР РФ</p>
      <h2 style='color:#0f766e;margin:8px 0;'>Поздравляем, $fio! Ваш сертификат выпущен</h2>
      <p>Вы успешно прошли обучение и сдали квалификационный экзамен по программе <strong>«{$course}»</strong>.</p>
      <div style='background:#f8fafc;border:1px solid #cbd5e1;padding:14px;border-radius:8px;margin:14px 0;'>
        <strong>Регистрационный номер:</strong> <span style='color:#1d4ed8;font-size:16px;'>$cert</span><br>
        <strong>Дата выдачи:</strong> $dt<br>
        <strong>Ссылка для работодателей:</strong> <a href='https://torgpuls.ru'>https://torgpuls.ru</a>
      </div>
      <p style='font-size:12px;color:#64748b;'>Исполнитель: Козина Анастасия Сергеевна (плательщик НПД, ИНН 253913599115) • Поддержка: support@torgpuls.ru</p>
    </div>";
    @mail($email, $encSubj("🎓 Ваш официальный сертификат РФ № $cert — ТОРГПУЛЬС"), $bodyCert, $headers);
    @mail($adminMail, $encSubj("🎓 Выпускник сдал экзамен: $fio ($cert)"), "Выпускник: $fio ($email)<br>Программа: $course<br>Сертификат: $cert<br>Дата: $dt", $headers);
    @file_put_contents(__DIR__ . '/users_log.txt', "$dt | CERT | $fio | $email | $course | $cert\n", FILE_APPEND);
    echo json_encode(['ok' => true]); exit;
}

echo json_encode(['ok' => false]);
