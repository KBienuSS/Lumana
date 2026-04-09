<?php
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

require 'PHPMailer/src/Exception.php';
require 'PHPMailer/src/PHPMailer.php';
require 'PHPMailer/src/SMTP.php';

// ── Nagłówki ────────────────────────────────────────────────────────────────
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: https://lumanaevents.pl');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') { http_response_code(204); exit; }
if ($_SERVER['REQUEST_METHOD'] !== 'POST')    { http_response_code(405); exit; }

// ── Odczyt danych ────────────────────────────────────────────────────────────
$raw  = file_get_contents('php://input');
$data = json_decode($raw, true);

if (!$data) {
    echo json_encode(['ok' => false, 'errors' => ['Nieprawidłowe dane.']]);
    exit;
}

// ── Pomocnicze ───────────────────────────────────────────────────────────────
function clean($val) {
    return htmlspecialchars(trim((string)$val), ENT_QUOTES, 'UTF-8');
}

// ── Walidacja ────────────────────────────────────────────────────────────────
$errors = [];

$fname  = trim($data['fname']  ?? '');
$femail = trim($data['femail'] ?? '');
$fphone = trim($data['fphone'] ?? '');
$ftype  = trim($data['ftype']  ?? '');
$fdate  = trim($data['fdate']  ?? '');
$fmsg   = trim($data['fmsg']   ?? '');
$attrs  = $data['attrs'] ?? [];

if (mb_strlen($fname) < 2 || !preg_match('/^[\p{L}\s\'\-]{2,60}$/u', $fname)) {
    $errors[] = 'Podaj imię i nazwisko (min. 2 znaki, tylko litery).';
}

if (!filter_var($femail, FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Podaj poprawny adres e-mail.';
}

if ($fphone && !preg_match('/^(\+?[\d\s\-()\xA0]{7,20})?$/', $fphone)) {
    $errors[] = 'Niepoprawny numer telefonu.';
}

$validTypes = ['Wesele','Urodziny','Jubileusz','Chrzciny','Event firmowy',
               'Baby shower','Studniówki','Bale na studiach','Targi tematyczne','Inne'];
if (!in_array($ftype, $validTypes, true)) {
    $errors[] = 'Wybierz rodzaj wydarzenia.';
}

if (!$fdate) {
    $errors[] = 'Wybierz datę wydarzenia.';
} else {
    $eventDate = DateTime::createFromFormat('Y-m-d', $fdate);
    $today     = new DateTime('today');
    if (!$eventDate || $eventDate < $today) {
        $errors[] = 'Data nie może być w przeszłości.';
    }
}

if (!is_array($attrs) || count($attrs) === 0) {
    $errors[] = 'Zaznacz przynajmniej jedną atrakcję.';
}

if (mb_strlen($fmsg) > 1000) {
    $errors[] = 'Wiadomość może mieć maksymalnie 1000 znaków.';
}

if (!empty($errors)) {
    echo json_encode(['ok' => false, 'errors' => $errors]);
    exit;
}

// ── Formatowanie daty ────────────────────────────────────────────────────────
$dateFormatted = (new DateTime($fdate))->format('d.m.Y');

// ── Budowanie HTML emaila do firmy ───────────────────────────────────────────
$attrListHtml = implode('', array_map(fn($a) => '<li style="margin-bottom:4px">• ' . clean($a) . '</li>', $attrs));

$emailBody = '
<!DOCTYPE html>
<html lang="pl">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f5f5f0;font-family:Georgia,serif">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f0;padding:40px 0">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0"
           style="background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.08)">

      <tr>
        <td style="background:#1a1a1a;padding:32px 40px;text-align:center">
          <p style="margin:0;color:#c9a96e;font-size:13px;letter-spacing:4px;text-transform:uppercase">Lumana Events</p>
          <h1 style="margin:8px 0 0;color:#fff;font-size:26px;font-weight:400">Nowe zapytanie</h1>
        </td>
      </tr>

      <tr>
        <td style="padding:40px">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td width="50%" style="vertical-align:top;padding-right:20px">
                <p style="margin:0 0 4px;font-size:11px;color:#999;letter-spacing:2px;text-transform:uppercase">Imię i nazwisko</p>
                <p style="margin:0 0 24px;font-size:16px;color:#1a1a1a">' . clean($fname) . '</p>
                <p style="margin:0 0 4px;font-size:11px;color:#999;letter-spacing:2px;text-transform:uppercase">Email</p>
                <p style="margin:0 0 24px;font-size:16px"><a href="mailto:' . clean($femail) . '" style="color:#c9a96e;text-decoration:none">' . clean($femail) . '</a></p>
              </td>
              <td width="50%" style="vertical-align:top">
                <p style="margin:0 0 4px;font-size:11px;color:#999;letter-spacing:2px;text-transform:uppercase">Telefon</p>
                <p style="margin:0 0 24px;font-size:16px;color:#1a1a1a">' . ($fphone ? clean($fphone) : '—') . '</p>
                <p style="margin:0 0 4px;font-size:11px;color:#999;letter-spacing:2px;text-transform:uppercase">Rodzaj wydarzenia</p>
                <p style="margin:0 0 24px;font-size:16px;color:#1a1a1a">' . clean($ftype) . '</p>
              </td>
            </tr>
          </table>

          <p style="margin:0 0 4px;font-size:11px;color:#999;letter-spacing:2px;text-transform:uppercase">Data wydarzenia</p>
          <p style="margin:0 0 24px;font-size:16px;color:#1a1a1a">' . $dateFormatted . '</p>

          <div style="background:#f9f6f0;border-left:3px solid #c9a96e;padding:20px 24px;border-radius:0 6px 6px 0;margin-bottom:24px">
            <p style="margin:0 0 12px;font-size:11px;color:#999;letter-spacing:2px;text-transform:uppercase">Wybrane atrakcje</p>
            <ul style="margin:0;padding:0;list-style:none;font-size:15px;color:#1a1a1a">' . $attrListHtml . '</ul>
          </div>

          ' . ($fmsg ? '
          <p style="margin:0 0 4px;font-size:11px;color:#999;letter-spacing:2px;text-transform:uppercase">Wiadomość</p>
          <p style="margin:0;font-size:15px;color:#333;line-height:1.7;border:1px solid #eee;border-radius:6px;padding:16px 20px;background:#fafafa">'
            . nl2br(clean($fmsg)) . '</p>' : '') . '
        </td>
      </tr>

      <tr>
        <td style="background:#f9f6f0;padding:20px 40px;text-align:center;border-top:1px solid #eee">
          <p style="margin:0;font-size:12px;color:#aaa">Wiadomość wysłana przez formularz na lumanaevents.pl</p>
        </td>
      </tr>

    </table>
  </td></tr>
</table>
</body></html>';

// ── Budowanie emaila potwierdzającego dla klienta ────────────────────────────
$firstName    = explode(' ', $fname)[0];
$confirmBody  = '
<!DOCTYPE html>
<html lang="pl">
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#f5f5f0;font-family:Georgia,serif">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f0;padding:40px 0">
  <tr><td align="center">
    <table width="600" cellpadding="0" cellspacing="0"
           style="background:#fff;border-radius:8px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,.08)">
      <tr>
        <td style="background:#1a1a1a;padding:32px 40px;text-align:center">
          <p style="margin:0;color:#c9a96e;font-size:13px;letter-spacing:4px;text-transform:uppercase">Lumana Events</p>
          <h1 style="margin:8px 0 0;color:#fff;font-size:26px;font-weight:400">Dziękujemy za zapytanie</h1>
        </td>
      </tr>
      <tr>
        <td style="padding:40px">
          <p style="font-size:16px;color:#333;line-height:1.7;margin:0 0 20px">Cześć <strong>' . clean($firstName) . '</strong>,</p>
          <p style="font-size:16px;color:#333;line-height:1.7;margin:0 0 20px">
            Otrzymaliśmy Twoje zapytanie dotyczące eventu w dniu <strong>' . $dateFormatted . '</strong>.
            Odezwiemy się w ciągu <strong>24 godzin</strong>.
          </p>
          <p style="font-size:15px;color:#666;line-height:1.7;margin:0 0 32px">
            W razie pilnych pytań możesz napisać do nas na Instagramie — często odpowiadamy jeszcze szybciej.
          </p>
          <p style="font-size:14px;color:#999;margin:0">Z pozdrowieniami,<br><span style="color:#c9a96e">Zespół Lumana Events</span></p>
        </td>
      </tr>
      <tr>
        <td style="background:#f9f6f0;padding:20px 40px;text-align:center;border-top:1px solid #eee">
          <p style="margin:0;font-size:12px;color:#aaa">© 2026 Lumana Events · kontakt@lumanaevents.pl</p>
        </td>
      </tr>
    </table>
  </td></tr>
</table>
</body></html>';

// ── Wysyłka przez PHPMailer ───────────────────────────────────────────────────
function sendMail(string $to, string $toName, string $subject, string $body, string $replyTo = ''): bool {
    $mail = new PHPMailer(true);
    try {
        $mail->isSMTP();
        $mail->Host       = 'serwer2680165.home.pl';      // ← serwer SMTP home.pl
        $mail->SMTPAuth   = true;
        $mail->Username   = 'kontakt@lumanaevents.pl';  // ← Twój email
        $mail->Password   = 'LUBaster777444222!';              // ← hasło do skrzynki
        $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
        $mail->Port       = 587;
        $mail->CharSet    = 'UTF-8';

        $mail->setFrom('kontakt@lumanaevents.pl', 'Lumana Events');
        $mail->addAddress($to, $toName);
        if ($replyTo) $mail->addReplyTo($replyTo);

        $mail->isHTML(true);
        $mail->Subject = $subject;
        $mail->Body    = $body;

        $mail->send();
        return true;
    } catch (Exception $e) {
        error_log('PHPMailer error: ' . $mail->ErrorInfo);
        return false;
    }
}

// Email do firmy
$sent1 = sendMail(
    'kontakt@lumanaevents.pl',
    'Lumana Events',
    'Nowe zapytanie: ' . $ftype . ' · ' . $dateFormatted,
    $emailBody,
    $femail
);

// Email potwierdzający do klienta
$sent2 = sendMail(
    $femail,
    $fname,
    'Potwierdzenie zapytania — Lumana Events',
    $confirmBody
);

if ($sent1 && $sent2) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode([
        'ok'     => false,
        'errors' => ['Wystąpił błąd serwera. Napisz bezpośrednio na kontakt@lumanaevents.pl']
    ]);
}