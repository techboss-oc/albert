<?php
// Contact form backend. Deploy alongside the built site (Laragon/Apache/PHP hosting).
// Configure the recipient with env var CONTACT_TO or edit $RECIPIENT below. Messages are ALWAYS also saved to api/messages.jsonl.
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo '{"ok":false}'; exit; }

$RECIPIENT = getenv('CONTACT_TO') ?: ''; // intentionally blank: no email is invented. Set it before going live.
$d = json_decode(file_get_contents('php://input'), true) ?: [];
$name = trim(strip_tags($d['name'] ?? ''));
$email = trim($d['email'] ?? '');
$type = trim(strip_tags($d['type'] ?? 'General enquiry'));
$msg = trim(strip_tags($d['message'] ?? ''));
if (!empty($d['website'])) { echo '{"ok":true}'; exit; } // honeypot
if (strlen($name) < 2 || !filter_var($email, FILTER_VALIDATE_EMAIL) || strlen($msg) < 10 || strlen($msg) > 5000) { http_response_code(422); echo '{"ok":false,"error":"invalid"}'; exit; }

$record = ['at' => date('c'), 'name' => $name, 'email' => $email, 'type' => $type, 'message' => $msg, 'ip' => $_SERVER['REMOTE_ADDR'] ?? ''];
if (file_put_contents(__DIR__ . '/messages.jsonl', json_encode($record) . "\n", FILE_APPEND | LOCK_EX) === false) { http_response_code(500); echo '{"ok":false}'; exit; }
if ($RECIPIENT) {
  @mail($RECIPIENT, "[Website] $type from $name", "From: $name <$email>\n\n$msg", "Reply-To: $email\r\nContent-Type: text/plain; charset=utf-8");
}
echo '{"ok":true}';

