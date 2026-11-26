<?php
require_once __DIR__ . '/auth.php';

if (admin_logged()) {
    redirect('admin/index.php');
}

$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $res = admin_login($_POST['username'] ?? '', $_POST['password'] ?? '');
    if ($res['ok']) redirect('admin/index.php');
    $error = $res['error'];
}
?>
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Connexion – Administration TRANSTORK</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&display=swap">
<link rel="stylesheet" href="<?= url('assets/css/style.css') ?>">
</head>
<body>
<div class="login-wrap">
  <div class="login-card">
    <div class="logo"><i></i>TRANSTORK</div>
    <h1>Administration</h1>
    <?php if ($error): ?><div class="alert err"><?= e($error) ?></div><?php endif; ?>
    <form method="post" action="login.php">
      <label class="fld">Utilisateur
        <input type="text" name="username" required autofocus autocomplete="username">
      </label>
      <label class="fld">Mot de passe
        <input type="password" name="password" required autocomplete="current-password">
      </label>
      <button class="btn" type="submit" style="width:100%">Se connecter</button>
    </form>
    <p class="mute" style="text-align:center;margin-top:16px;font-size:.85rem">
      Identifiants par défaut après installation : <b>admin</b> / mot de passe choisi à l'installation.
    </p>
  </div>
</div>
</body>
</html>
