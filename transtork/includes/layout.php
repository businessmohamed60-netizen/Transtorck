<?php
/**
 * Layout public : header, footer, HTML
 * Variables attendues : $page_title, $body_class
 */
require_once __DIR__ . '/functions.php';
require_once __DIR__ . '/db.php';

boot_session();

// Langue choisie (fr, en, ar)
$lang = $_GET['lang'] ?? ($_SESSION['lang'] ?? 'fr');
if (in_array($lang, ['fr', 'en', 'ar'], true)) {
    $_SESSION['lang'] = $lang;
} else {
    $lang = 'fr';
}
$LANG = load_lang($lang);
$is_rtl = ($lang === 'ar');

// Compteur de la liste de devis
$quote_count = count($_SESSION['quote'] ?? []);

// Données du site (réglages)
$settings = [];
try {
    foreach ($pdo->query('SELECT skey, svalue FROM settings') as $row) {
        $settings[$row['skey']] = $row['svalue'];
    }
} catch (Exception $ex) {
    // base pas encore installée
}

$site_phone    = $settings['contact_phone']    ?? '+212 6 00 00 00 00';
$site_email    = $settings['contact_email']    ?? NOTIFY_EMAIL;
$site_address  = $settings['contact_address']  ?? '';
$footer_note   = $settings['footer_note']      ?? 'Automatic transmission parts. Precision in every shift.';

// Catégories pour le menu / footer
$nav_categories = [];
try {
    $nav_categories = $pdo->query('SELECT id, slug, name_fr, name_en, name_ar FROM categories ORDER BY sort_order, name_fr')->fetchAll();
} catch (Exception $ex) {
    $nav_categories = [];
}
function cat_name($c, $lang) {
    $col = 'name_' . $lang;
    return $c[$col] !== '' ? $c[$col] : $c['name_fr'];
}
?>
<!DOCTYPE html>
<html lang="<?= e($lang) ?>" dir="<?= $is_rtl ? 'rtl' : 'ltr' ?>">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title><?= e($page_title ?? SITE_NAME) ?></title>
<meta name="description" content="<?= e($page_desc ?? 'Repair components and technical solutions for automatic transmissions. Precision in every shift.') ?>">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;700;800&display=swap">
<link rel="stylesheet" href="<?= url('assets/css/style.css') ?>">
<link rel="icon" type="image/svg+xml" href="<?= url('assets/img/favicon.svg') ?>">
</head>
<body>
<header id="siteHeader">
  <div class="wrap hd">
    <a class="logo" href="<?= url('') ?>" aria-label="TRANSTORK"><i></i>TRANSTORK</a>
    <nav class="main" id="mainNav" aria-label="Main">
      <a href="<?= url('') ?>"><?= __('home') ?></a>
      <a href="<?= url('catalogue') ?>"><?= __('catalogue') ?></a>
      <a href="<?= url('recherche-boite') ?>"><?= __('finder') ?></a>
      <a href="<?= url('bibliotheque') ?>"><?= __('library') ?></a>
      <a href="<?= url('a-propos') ?>"><?= __('about') ?></a>
      <a href="<?= url('contact') ?>"><?= __('contact') ?></a>
    </nav>
    <span class="sp"></span>
    <form class="gs" role="search" method="get" action="<?= url('catalogue') ?>">
      <input type="search" name="q" placeholder="<?= __('search') ?>" aria-label="<?= __('search') ?>">
      <button type="submit" aria-label="<?= __('search') ?>">&#8981;</button>
    </form>
    <select id="langSel" aria-label="Language" data-baseurl="<?= url('') ?>">
      <option value="fr" <?= $lang === 'fr' ? 'selected' : '' ?>>FR</option>
      <option value="en" <?= $lang === 'en' ? 'selected' : '' ?>>EN</option>
      <option value="ar" <?= $lang === 'ar' ? 'selected' : '' ?>>AR</option>
    </select>
    <a class="btn lime sm" href="<?= url('devis') ?>"><?= __('quote') ?> <span class="qbadge" id="quoteBadge"><?= $quote_count ?></span></a>
    <button class="burger" id="burger" aria-label="Menu" aria-expanded="false">&#9776;</button>
  </div>
</header>

<main>
<?= $content ?? '' ?>
</main>

<footer>
  <div class="wrap">
    <div class="fg">
      <div>
        <div class="logo" style="color:#fff"><i></i>TRANSTORK</div>
        <p><?= e($footer_note) ?></p>
      </div>
      <div>
        <h3><?= __('categories') ?></h3>
        <?php foreach (array_slice($nav_categories, 0, 5) as $c): ?>
          <a href="<?= url('catalogue?cat=' . urlencode($c['slug'])) ?>"><?= e(cat_name($c, $lang)) ?></a>
        <?php endforeach; ?>
      </div>
      <div>
        <h3><?= __('finder') ?></h3>
        <a href="<?= url('recherche-boite') ?>"><?= __('by_manufacturer') ?></a>
        <a href="<?= url('recherche-boite') ?>"><?= __('by_code') ?></a>
        <a href="<?= url('bibliotheque') ?>"><?= __('library') ?></a>
      </div>
      <div>
        <h3><?= __('contact') ?></h3>
        <?php if ($site_phone): ?><a href="tel:<?= e(preg_replace('/\s+/', '', $site_phone)) ?>"><?= e($site_phone) ?></a><?php endif; ?>
        <a href="mailto:<?= e($site_email) ?>"><?= e($site_email) ?></a>
        <a href="<?= url('devis') ?>"><?= __('quote') ?></a>
        <?php if ($site_address): ?><span style="display:block;padding:3px 0"><?= e($site_address) ?></span><?php endif; ?>
      </div>
      <div class="cp">
        <span>&copy; <?= date('Y') ?> TRANSTORK</span>
        <span>LinkedIn &middot; YouTube &middot; Facebook</span>
      </div>
    </div>
  </div>
</footer>

<div id="toast" role="status" aria-live="polite"></div>
<script src="<?= url('assets/js/site.js') ?>"></script>
</body>
</html>
