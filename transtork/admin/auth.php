<?php
/**
 * Authentification admin : vérification de session + délai anti brute-force
 */
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/db.php';

boot_session();

function admin_logged() {
    return !empty($_SESSION['admin_id']);
}

function admin_require() {
    if (!admin_logged()) {
        redirect('admin/login.php');
    }
}

/** Vérifie identifiants, avec temporisation après 5 échecs */
function admin_login($username, $password) {
    $now = time();
    $_SESSION['login_fails'] = $_SESSION['login_fails'] ?? 0;
    $_SESSION['login_last'] = $_SESSION['login_last'] ?? 0;

    if ($_SESSION['login_fails'] >= 5 && ($now - $_SESSION['login_last']) < 300) {
        return ['ok' => false, 'error' => 'Trop de tentatives. Patientez 5 minutes.'];
    }

    $st = $pdo->prepare('SELECT * FROM admin_users WHERE username = ? LIMIT 1');
    $st->execute([trim($username)]);
    $u = $st->fetch();

    if ($u && password_verify($password, $u['password_hash'])) {
        session_regenerate_id(true);
        $_SESSION['admin_id'] = $u['id'];
        $_SESSION['admin_name'] = $u['username'];
        $_SESSION['login_fails'] = 0;
        // Mise à jour du hash si nécessaire (migration automatique)
        if (password_needs_rehash($u['password_hash'], PASSWORD_DEFAULT)) {
            $up = $pdo->prepare('UPDATE admin_users SET password_hash = ? WHERE id = ?');
            $up->execute([password_hash($password, PASSWORD_DEFAULT), $u['id']]);
        }
        return ['ok' => true];
    }

    $_SESSION['login_fails']++;
    $_SESSION['login_last'] = $now;
    return ['ok' => false, 'error' => 'Identifiants incorrects.'];
}

function admin_logout() {
    boot_session();
    unset($_SESSION['admin_id'], $_SESSION['admin_name']);
    session_regenerate_id(true);
}
