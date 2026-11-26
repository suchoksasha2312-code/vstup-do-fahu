<?php
header('Content-Type: text/plain; charset=utf-8');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); exit('POST only'); }
$name=trim($_POST['name'] ?? ''); $email=trim($_POST['email'] ?? ''); $message=trim($_POST['message'] ?? '');
if (!$name || strlen($name)>100 || !filter_var($email,FILTER_VALIDATE_EMAIL) || strlen($email)>254 || !$message || strlen($message)>5000) {http_response_code(400);exit('Перевірте поля форми.');}
try { $db=new PDO('mysql:host=localhost;dbname=pa_site;charset=utf8mb4','root','',[PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]); $q=$db->prepare('INSERT INTO feedback (name,email,message) VALUES (?,?,?)');$q->execute([$name,$email,$message]);echo 'Повідомлення збережено у локальній базі.'; } catch (PDOException $e) {http_response_code(503);echo 'База недоступна. Перевірте налаштування XAMPP.';}
