<?php
// send-enquiry.php
// This handles form submissions when the site is deployed statically on a PHP host.
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;
use PHPMailer\PHPMailer\SMTP;

require 'PHPMailer/Exception.php';
require 'PHPMailer/PHPMailer.php';
require 'PHPMailer/SMTP.php';

try {
    $json = file_get_contents('php://input');
    $data = json_decode($json, true);

    if (!$data) {
        echo json_encode(["success" => false, "message" => "Invalid data"]);
        exit;
    }

    $formName = htmlspecialchars($data['formName'] ?? '');
    $name = htmlspecialchars($data['name'] ?? '');
    $email = htmlspecialchars($data['email'] ?? '');
    $phone = htmlspecialchars($data['phone'] ?? '');
    $city = htmlspecialchars($data['city'] ?? '');
    $message = htmlspecialchars($data['message'] ?? '');
    $product = htmlspecialchars($data['product'] ?? '');

    $mail = new PHPMailer(true);

    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'shivbalajisurgical@gmail.com';
    $mail->Password   = 'gzxniepelnmsrydz';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;

    $mail->setFrom('shivbalajisurgical@gmail.com', 'Shiv Balaji Website');
    $mail->addAddress('shivbalajisurgical@gmail.com');
    $mail->addBCC('brandbanalo16@gmail.com');
    if($email) {
        $mail->addReplyTo($email, $name);
    }

    $mail->isHTML(true);
    $mail->Subject = "🔔 New Enquiry Received From Shiv Balaji Surgical Landing Page – " . $formName;

    $cityRow = $city ? "
          <tr style='border-bottom: 1px solid #eee;'>
            <td style='padding: 10px 0; font-weight: bold; color: #555;'>City:</td>
            <td style='padding: 10px 0; color: #111;'>{$city}</td>
          </tr>" : '';

    $productRow = $product ? "
          <tr style='border-bottom: 1px solid #eee;'>
            <td style='padding: 10px 0; font-weight: bold; color: #555;'>Product/Service:</td>
            <td style='padding: 10px 0; color: #111;'>{$product}</td>
          </tr>" : '';

    $emailHtml = "
      <div style='font-family: Arial, sans-serif; max-width: 600px; padding: 20px; border: 1px solid #eee; border-radius: 8px;'>
        <h2 style='color: #FF5722; border-bottom: 2px solid #eee; padding-bottom: 10px;'>New Website Enquiry</h2>
        <h3 style='color: #333;'>Shiv Balaji Surgical</h3>
        
        <table style='width: 100%; border-collapse: collapse; margin-top: 20px;'>
          <tr style='border-bottom: 1px solid #eee;'>
            <td style='padding: 10px 0; font-weight: bold; width: 30%; color: #555;'>Form Name:</td>
            <td style='padding: 10px 0; color: #111;'>{$formName}</td>
          </tr>
          <tr style='border-bottom: 1px solid #eee;'>
            <td style='padding: 10px 0; font-weight: bold; color: #555;'>Name:</td>
            <td style='padding: 10px 0; color: #111;'>{$name}</td>
          </tr>
          <tr style='border-bottom: 1px solid #eee;'>
            <td style='padding: 10px 0; font-weight: bold; color: #555;'>Email:</td>
            <td style='padding: 10px 0; color: #111;'>{$email}</td>
          </tr>
          <tr style='border-bottom: 1px solid #eee;'>
            <td style='padding: 10px 0; font-weight: bold; color: #555;'>Phone:</td>
            <td style='padding: 10px 0; color: #111;'>{$phone}</td>
          </tr>
          {$cityRow}
          {$productRow}
          <tr>
            <td style='padding: 10px 0; font-weight: bold; color: #555; vertical-align: top;'>Message:</td>
            <td style='padding: 10px 0; color: #111; white-space: pre-wrap;'>{$message}</td>
          </tr>
        </table>
        
        <div style='margin-top: 30px; font-size: 12px; color: #888; border-top: 1px solid #eee; padding-top: 10px;'>
          <p>Date: " . date('Y-m-d H:i:s') . "</p>
          <p>Page: Shiv Balaji Surgical Landing Page</p>
        </div>
      </div>
    ";

    $mail->Body    = $emailHtml;
    $mail->AltBody = strip_tags(str_replace(['<br>', '</tr>'], ["\n", "\n"], $emailHtml));

    $mail->send();
    echo json_encode(["success" => true, "message" => "Thank you! Your enquiry has been submitted successfully."]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "message" => "Message could not be sent. Mailer Error: {$mail->ErrorInfo}"]);
}
