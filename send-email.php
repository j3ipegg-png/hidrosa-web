<?php
header('Content-Type: application/json');

// Recopilar datos
$inputJSON = file_get_contents('php://input');
$input = json_decode($inputJSON, TRUE);

if (empty($input)) {
    $input = $_POST;
}

$name = isset($input["name"]) ? strip_tags(trim($input["name"])) : "Sin nombre";
$email = isset($input["email"]) ? filter_var(trim($input["email"]), FILTER_SANITIZE_EMAIL) : "Sin email";
$message = isset($input["message"]) ? strip_tags(trim($input["message"])) : "Sin mensaje";

// Destinatario proporcionado por el usuario
$to = "isalamanca@hidrosa.cl"; 
$subject = "CONSULTA WEB HIDROSA: " . $name;

// IMPORTANTE PARA HOSTINGER: 
// El 'From' DEBE ser una cuenta real creada en tu panel de Hostinger.
// Usamos tu correo real para asegurar que el servidor lo acepte.
$from = "isalamanca@hidrosa.cl"; 

$email_content = "Nueva consulta desde formulario web Hidrosa\n";
$email_content .= "----------------------------------------\n\n";
$email_content .= "Nombre: $name\n";
$email_content .= "Email de contacto: $email\n";
$email_content .= "Mensaje:\n$message\n\n";
$email_content .= "----------------------------------------\n";
$email_content .= "Enviado el: " . date("d/m/Y H:i:s") . "\n";

// Cabeceras robustas
$headers = "From: Formulario Web <$from>\r\n";
$headers .= "Reply-To: $email\r\n";
$headers .= "MIME-Version: 1.0\r\n";
$headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
$headers .= "X-Mailer: PHP/" . phpversion();

// Intentar enviar
if (mail($to, $subject, $email_content, $headers)) {
    echo json_encode([
        "success" => true, 
        "message" => "Mensaje enviado con éxito a $to"
    ]);
} else {
    // Si falla, intentamos una versión simplificada de cabeceras
    $simple_headers = "From: $from";
    if (mail($to, $subject, $email_content, $simple_headers)) {
        echo json_encode([
            "success" => true, 
            "message" => "Mensaje enviado con éxito (vía backup)"
        ]);
    } else {
        http_response_code(500);
        echo json_encode([
            "success" => false, 
            "message" => "El servidor de correo rechazó el mensaje. Revisa que $from esté creada en Hostinger."
        ]);
    }
}
?>
