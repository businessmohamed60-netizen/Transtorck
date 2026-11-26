<?php
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/db.php';

boot_session();
$LANG = load_lang($_SESSION['lang'] ?? 'fr');

// Récupération des contenus
$slides = $pdo->query('SELECT * FROM slides WHERE published = 1 ORDER BY sort_order, id')->fetchAll();
$categories = $pdo->query('SELECT * FROM categories ORDER BY sort_order, name_fr')->fetchAll();
$featured = $pdo->query('SELECT p.*, c.slug AS cat_slug FROM products p LEFT JOIN categories c ON c.id = p.category_id WHERE p.featured = 1 ORDER BY p.reference LIMIT 8')->fetchAll();
$total_products = (int)$pdo->query('SELECT COUNT(*) FROM products')->fetchColumn();
$total_trans = (int)$pdo->query('SELECT COUNT(*) FROM transmissions')->fetchColumn();

$product_card = function ($p) use ($LANG) {
    $img = $p['image'] ? url('assets/uploads/' . rawurlencode($p['image'])) : null;
    $inQuote = false;
    foreach ($_SESSION['quote'] ?? [] as $q) { if ($q['ref'] === $p['reference']) { $inQuote = true; break; } }
    ob_start(); ?>
    <article class="card cat">
      <a href="<?= url('produit?ref=' . urlencode($p['reference'])) ?>">
        <div class="im"><?= $img ? '<img src="' . e($img) . '" alt="' . e($p['name_fr']) . '" loading="lazy">' : '<svg viewBox="0 0 120 120" width="62%" fill="none" stroke="#1E6548" aria-hidden="true"><circle cx="60" cy="60" r="44" stroke-width="12" stroke-dasharray="10" opacity=".35"/><circle cx="60" cy="60" r="34" stroke-width="4"/><circle cx="60" cy="60" r="8" fill="#1E6548"/></svg>' ?></div>
      </a>
      <div class="b">
        <div class="ref"><?= e($p['reference']) ?></div>
        <h3><?= e($p['name_fr']) ?></h3>
        <div class="mute" style="font-size:.88rem"><?= e($p['oem_reference']) ?></div>
        <div class="act" style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
          <a class="btn ghost sm" href="<?= url('produit?ref=' . urlencode($p['reference'])) ?>"><?= __('view') ?></a>
          <button class="btn sm" data-add-quote="<?= e($p['reference']) ?>" data-added="Ajouté au devis" <?= $inQuote ? 'disabled' : '' ?>><?= $inQuote ? __('in_quote') : __('add_quote') ?></button>
        </div>
      </div>
    </article>
    <?php return ob_get_clean();
};

ob_start();
?>
<!-- SLIDER -->
<?php if ($slides): ?>
<section class="sl">
  <?php $s0 = $slides[0]; ?>
  <?php if ($s0['image']): ?><img class="bgimg" src="<?= url('assets/uploads/' . rawurlencode($s0['image'])) ?>" alt=""><?php endif; ?>
  <div class="wrap inner">
    <h1><?= e($s0['title_fr'] ?: __('hero_title')) ?></h1>
    <p><?= e($s0['text_fr'] ?: __('hero_sub')) ?></p>
    <div class="cta">
      <a class="btn lime" href="<?= url('catalogue') ?>"><?= __('cta_catalogue') ?></a>
      <a class="btn onDark" href="<?= url('recherche-boite') ?>"><?= __('cta_finder') ?></a>
    </div>
  </div>
</section>
<?php else: ?>
<section class="sl">
  <div class="wrap inner">
    <h1><?= __('hero_title') ?></h1>
    <p><?= __('hero_sub') ?></p>
    <div class="cta">
      <a class="btn lime" href="<?= url('catalogue') ?>"><?= __('cta_catalogue') ?></a>
      <a class="btn onDark" href="<?= url('recherche-boite') ?>"><?= __('cta_finder') ?></a>
    </div>
  </div>
</section>
<?php endif; ?>

<!-- AUTRES SLIDES -->
<?php foreach (array_slice($slides, 1) as $s): ?>
<section class="sec alt">
  <div class="wrap">
    <div class="card" style="display:grid;grid-template-columns:1fr 1fr;align-items:center">
      <?php if ($s['image']): ?><img src="<?= url('assets/uploads/' . rawurlencode($s['image'])) ?>" alt="<?= e($s['title_fr']) ?>" style="height:100%;object-fit:cover;min-height:220px"><?php endif; ?>
      <div style="padding:32px">
        <h2><?= e($s['title_fr']) ?></h2>
        <p class="mute"><?= e($s['text_fr']) ?></p>
        <?php if ($s['link_url']): ?><a class="btn" href="<?= e($s['link_url']) ?>"><?= e($s['link_label_fr'] ?: __('view')) ?></a><?php endif; ?>
      </div>
    </div>
  </div>
</section>
<?php endforeach; ?>

<!-- FINDER -->
<section class="sec">
  <div class="wrap">
    <div class="finder">
      <h2><?= __('finder_title') ?></h2>
      <p class="mute"><?= __('finder_desc') ?></p>
      <form method="get" action="<?= url('recherche-boite') ?>" class="fi" style="margin-top:18px">
        <input type="text" name="q" placeholder="ZF, Aisin, 6HP26, JF011E…" aria-label="<?= __('search') ?>">
        <button class="btn" type="submit"><?= __('finder') ?></button>
      </form>
      <p class="mute" style="margin-top:14px;font-size:.9rem"><?= $total_trans ?> boîtes référencées &middot; <?= $total_products ?> <?= __('products') ?></p>
    </div>
  </div>
</section>

<!-- CATEGORIES -->
<section class="sec alt">
  <div class="wrap">
    <h2><?= __('categories') ?></h2>
    <div class="grid g4">
      <?php foreach ($categories as $c): ?>
      <a class="card cat" href="<?= url('catalogue?cat=' . urlencode($c['slug'])) ?>">
        <div class="im">
          <?php if ($c['image']): ?>
            <img src="<?= url('assets/uploads/' . rawurlencode($c['image'])) ?>" alt="<?= e($c['name_fr']) ?>" loading="lazy">
          <?php else: ?>
            <svg viewBox="0 0 120 120" width="62%" fill="none" stroke="#1E6548" aria-hidden="true"><circle cx="60" cy="60" r="30" stroke-width="10" stroke-dasharray="8" opacity=".3"/><circle cx="60" cy="60" r="20" stroke-width="4"/></svg>
          <?php endif; ?>
        </div>
        <div class="b">
          <h3><?= e($c['name_fr']) ?></h3>
          <p><?= e($c['description_fr']) ?></p>
          <span class="lk"><?= __('view') ?></span>
        </div>
      </a>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- FEATURED -->
<section class="sec">
  <div class="wrap">
    <h2><?= __('featured') ?></h2>
    <?php if ($featured): ?>
    <div class="grid g4">
      <?php foreach ($featured as $p) echo $product_card($p); ?>
    </div>
    <?php else: ?>
    <div class="empty"><?= __('no_product') ?></div>
    <?php endif; ?>
    <p style="margin-top:24px"><a class="btn ghost" href="<?= url('catalogue') ?>"><?= __('all_products') ?></a></p>
  </div>
</section>

<!-- WHY -->
<section class="sec alt">
  <div class="wrap">
    <h2><?= __('why') ?></h2>
    <div class="grid g4 pillars">
      <?php
      $pillars = [
        ['Précision technique', 'Tolérances et compatibilité vérifiées par famille de boîte.'],
        ['Composants fiables', 'Des pièces sélectionnées pour des résultats de réfection répétables.'],
        ['Expertise transmission', 'Organisé par constructeur, code et génération.'],
        ['Support professionnel', 'Assistance technique pour ateliers et reconditionneurs.'],
      ];
      foreach ($pillars as $pl): ?>
      <div class="card"><h3><?= e($pl[0]) ?></h3><p class="mute"><?= e($pl[1]) ?></p></div>
      <?php endforeach; ?>
    </div>
  </div>
</section>

<!-- PRO BAND -->
<section class="sec">
  <div class="wrap">
    <div class="band">
      <div>
        <h2><?= __('pro_title') ?></h2>
        <p><?= __('pro_desc') ?></p>
      </div>
      <a class="btn lime" href="<?= url('contact') ?>"><?= __('join') ?></a>
    </div>
  </div>
</section>

<!-- LIBRARY -->
<section class="sec alt">
  <div class="wrap">
    <h2><?= __('lib_title') ?></h2>
    <p class="mute"><?= __('lib_desc') ?></p>
    <div class="grid g4">
      <?php foreach (['Documentation technique', 'Guides de montage', 'Schémas de composants', 'Spécifications produits'] as $x): ?>
      <a class="card" style="padding:20px" href="<?= url('bibliotheque') ?>"><h3><?= e($x) ?></h3><span class="lk"><?= __('view') ?></span></a>
      <?php endforeach; ?>
    </div>
  </div>
</section>
<?php
$content = ob_get_clean();
$page_title = 'TRANSTORK – ' . __('hero_title');
require __DIR__ . '/../includes/layout.php';
