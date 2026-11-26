<?php
/**
 * Fonctions utilitaires (échappement, URL, sessions, i18n, uploads)
 */

/** Échapper une chaîne pour l'affichage HTML */
function e($s) {
    return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8');
}

/** Construire une URL propre à partir de la BASE_URL */
function url($path = '') {
    return rtrim(BASE_URL, '/') . '/' . ltrim($path, '/');
}

/** Redirection */
function redirect($path) {
    header('Location: ' . url($path));
    exit;
}

/** Démarrer la session (une seule fois) */
function boot_session() {
    if (session_status() === PHP_SESSION_NONE) {
        session_start();
    }
}

/** Jeton CSRF */
function csrf_token() {
    boot_session();
    if (empty($_SESSION['csrf'])) {
        $_SESSION['csrf'] = bin2hex(random_bytes(24));
    }
    return $_SESSION['csrf'];
}

function csrf_field() {
    return '<input type="hidden" name="csrf" value="' . csrf_token() . '">';
}

function csrf_check($token) {
    boot_session();
    return isset($_SESSION['csrf']) && hash_equals($_SESSION['csrf'], (string)$token);
}

/** Générer un slug à partir d'un texte */
function slugify($text) {
    $text = strtolower(trim($text));
    $text = preg_replace('/[^a-z0-9]+/', '-', $text);
    $text = trim($text, '-');
    return $text !== '' ? $text : 'item';
}

/** Traduction simple avec fallback */
function __($key) {
    global $LANG;
    $lang = $LANG ?? [];
    return $lang[$key] ?? $key;
}

/** Charger le fichier de langue (fr, en, ar) */
function load_lang($code = 'fr') {
    $allowed = ['fr', 'en', 'ar'];
    if (!in_array($code, $allowed, true)) $code = 'fr';
    $file = ROOT_PATH . '/includes/lang/' . $code . '.php';
    return file_exists($file) ? require $file : [];
}

/** Envoi d'email simple via mail() */
function send_mail($to, $subject, $body, $replyTo = '') {
    $headers = [
        'From: ' . SITE_NAME . ' <no-reply@' . parse_url(BASE_URL, PHP_URL_HOST) . '>',
        'Content-Type: text/plain; charset=UTF-8',
    ];
    if ($replyTo) $headers[] = 'Reply-To: ' . $replyTo;
    @mail($to, $subject, $body, implode("\r\n", $headers));
}

/** Téléversement d'une image (jpg, png, webp) – retourne le nom du fichier ou null */
function upload_image($field, $prefix = 'img') {
    if (empty($_FILES[$field]) || $_FILES[$field]['error'] === UPLOAD_ERR_NO_FILE) {
        return null;
    }
    $f = $_FILES[$field];
    if ($f['error'] !== UPLOAD_ERR_OK) {
        throw new RuntimeException('Erreur de téléversement (code ' . $f['error'] . ').');
    }
    if ($f['size'] > 4 * 1024 * 1024) {
        throw new RuntimeException('Image trop lourde (max 4 Mo).');
    }
    $info = @getimagesize($f['tmp_name']);
    if ($info === false) {
        throw new RuntimeException('Le fichier n\'est pas une image valide.');
    }
    $ext = image_type_to_extension($info[2], false); // jpeg, png, webp...
    $allowed = ['jpeg', 'png', 'webp', 'gif'];
    if (!in_array($ext, $allowed, true)) {
        throw new RuntimeException('Format d\'image non autorisé (jpg, png, webp, gif).');
    }
    if (!is_dir(UPLOAD_PATH)) {
        @mkdir(UPLOAD_PATH, 0755, true);
    }
    $name = $prefix . '-' . date('Ymd-His') . '-' . bin2hex(random_bytes(4)) . '.' . $ext;
    $dest = UPLOAD_PATH . '/' . $name;
    if (!move_uploaded_file($f['tmp_name'], $dest)) {
        throw new RuntimeException('Impossible d\'enregistrer l\'image sur le serveur.');
    }
    return $name;
}

/** Supprimer une image du dossier uploads si elle existe */
function delete_image($name) {
    if ($name && strpos($name, '/') === false && strpos($name, '\\') === false) {
        $file = UPLOAD_PATH . '/' . $name;
        if (is_file($file)) @unlink($file);
    }
}

/** Formatage prix */
function format_price($price) {
    return number_format((float)$price, 2, ',', ' ') . ' €';
}
