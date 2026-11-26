<?php
/**
 * Dashboard admin : page principale avec navigation
 */
require_once __DIR__ . '/auth.php';
admin_require();
require_once __DIR__ . '/../includes/db.php';

$tab = $_GET['tab'] ?? 'dashboard';
$tabs = [
    'dashboard'     => 'Tableau de bord',
    'products'      => 'Produits',
    'categories'    => 'Catégories',
    'transmissions' => 'Boîtes (codes)',
    'slides'        => 'Slides accueil',
    'docs'          => 'Bibliothèque',
    'quotes'        => 'Demandes de devis',
    'messages'      => 'Messages',
    'settings'      => 'Réglages',
];

function admin_header($title, $tab) {
    global $tabs;
    ?>
<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title><?= e($title) ?> – Admin TRANSTORK</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;800&display=swap">
<link rel="stylesheet" href="<?= url('assets/css/style.css') ?>">
</head>
<body>
<div class="adm">
  <aside>
    <div class="alogo"><i></i>TRANSTORK</div>
    <small>ADMINISTRATION</small>
    <?php foreach ($tabs as $k => $label): ?>
      <a href="?tab=<?= e($k) ?>" class="<?= $tab === $k ? 'on' : '' ?>"><?= e($label) ?></a>
    <?php endforeach; ?>
    <a href="<?= url('') ?>" target="_blank" rel="noopener">Voir le site ↗</a>
    <a href="<?= url('admin/logout.php') ?>" style="color:#e8a1a1">Déconnexion</a>
  </aside>
  <div class="main">
  <?php
}

function admin_footer() {
    ?>
  </div>
</div>
</body>
</html>
    <?php
}

/** Affiche un message flash stocké en session */
function flash() {
    if (!empty($_SESSION['flash_ok'])) {
        echo '<div class="alert ok">' . e($_SESSION['flash_ok']) . '</div>';
        unset($_SESSION['flash_ok']);
    }
    if (!empty($_SESSION['flash_err'])) {
        echo '<div class="alert err">' . e($_SESSION['flash_err']) . '</div>';
        unset($_SESSION['flash_err']);
    }
}

function flash_ok($msg)  { $_SESSION['flash_ok'] = $msg; }
function flash_err($msg) { $_SESSION['flash_err'] = $msg; }
