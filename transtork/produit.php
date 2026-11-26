<?php
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/db.php';
boot_session();
$LANG = load_lang($_SESSION['lang'] ?? 'fr');

$ref = trim($_GET['ref'] ?? '');
$st = $pdo->prepare('SELECT p.*, c.slug AS cat_slug, c.name_fr AS cat_name, c.name_en AS cat_name_en FROM products p LEFT JOIN categories c ON c.id = p.category_id WHERE p.reference = ? LIMIT 1');
$st->execute([$ref]);
$p = $st->fetch();

if (!$p) {
    http_response_code(404);
    ob_start(); ?>
    <section class="sec"><div class="wrap"><div class="empty"><h2>404</h2><p><?= __('no_product') ?></p><a class="btn" href="<?= url('catalogue') ?>"><?= __('back_catalogue') ?></a></div></div></section>
    <?php
    $content = ob_get_clean();
    $page_title = '404 – TRANSTORK';
    require __DIR__ . '/../includes/layout.php';
    exit;
}

// Transmissions compatibles + véhicules
$st = $pdo->prepare('SELECT t.* FROM transmissions t JOIN product_transmission pt ON pt.transmission_id = t.id WHERE pt.product_id = ? ORDER BY t.manufacturer, t.code');
$st->execute([$p['id']]);
$trans = $st->fetchAll();
$vehicles = [];
foreach ($trans as $t) {
    foreach (array_filter(array_map('trim', explode(',', (string)$t['vehicles']))) as $v) $vehicles[] = $v;
}
$vehicles = array_values(array_unique($vehicles));

// Images additionnelles
$extra_imgs = [];
foreach ([2, 3, 4] as $n) {
    if (!empty($p["image$n"])) $extra_imgs[] = $p["image$n"];
}

// Produits associés (même catégorie)
$related = [];
if ($p['category_id']) {
    $st = $pdo->prepare('SELECT * FROM products WHERE category_id = ? AND id != ? ORDER BY RAND() LIMIT 4');
    $st->execute([$p['category_id'], $p['id']]);
    $related = $st->fetchAll();
}

$inQuote = false;
foreach ($_SESSION['quote'] ?? [] as $qq) { if ($qq['ref'] === $p['reference']) { $inQuote = true; break; } }

ob_start();
?>
<section class="sec">
  <div class="wrap">
    <div class="crumb"><a href="<?= url('catalogue') ?>"><?= __('catalogue') ?></a> / <a href="<?= url('catalogue?cat=' . urlencode($p['cat_slug'])) ?>"><?= e($p['cat_name']) ?></a> / <?= e($p['reference']) ?></div>
    <div class="pd">
      <div>
        <div class="big" data-main-img-wrap>
          <?php if ($p['image']): ?>
            <img src="<?= url('assets/uploads/' . rawurlencode($p['image'])) ?>" alt="<?= e($p['name_fr']) ?>" data-main-img>
          <?php else: ?>
            <svg viewBox="0 0 120 120" width="55%" fill="none" stroke="#1E6548" aria-hidden="true"><circle cx="60" cy="60" r="44" stroke-width="12" stroke-dasharray="10" opacity=".35"/><circle cx="60" cy="60" r="34" stroke-width="4"/><circle cx="60" cy="60" r="24" stroke-width="2" stroke-dasharray="3 3"/><circle cx="60" cy="60" r="8" fill="#1E6548"/></svg>
          <?php endif; ?>
        </div>
        <?php if ($extra_imgs): ?>
        <div class="thumbs">
          <?php foreach ($extra_imgs as $im): ?>
            <img src="<?= url('assets/uploads/' . rawurlencode($im)) ?>" data-full="<?= url('assets/uploads/' . rawurlencode($im)) ?>" alt="">
          <?php endforeach; ?>
        </div>
        <?php endif; ?>
      </div>
      <div>
        <div class="ref" style="font-size:1rem"><?= e($p['reference']) ?></div>
        <h1 style="font-size:2.2rem"><?= e($p['name_fr']) ?></h1>
        <?php if ($p['description_fr']): ?><p class="mute"><?= nl2br(e($p['description_fr'])) ?></p><?php endif; ?>

        <div style="display:flex;gap:10px;flex-wrap:wrap;margin:20px 0">
          <button class="btn" data-add-quote="<?= e($p['reference']) ?>" data-added="Ajouté au devis" <?= $inQuote ? 'disabled' : '' ?>><?= $inQuote ? __('in_quote') : __('add_quote') ?></button>
          <a class="btn ghost" href="<?= url('contact') ?>"><?= __('tech_support') ?></a>
        </div>

        <table class="spec">
          <tr><th><?= __('category') ?></th><td><?= e($p['cat_name']) ?></td></tr>
          <?php if ($trans): ?>
          <tr><th><?= __('compatible') ?></th><td>
            <?php foreach ($trans as $t): ?>
              <a class="tag" href="<?= url('recherche-boite?q=' . urlencode($t['code'])) ?>"><?= e($t['manufacturer'] . ' ' . $t['code']) ?></a>
            <?php endforeach; ?>
          </td></tr>
          <?php endif; ?>
          <?php if ($vehicles): ?><tr><th><?= __('applications') ?></th><td><?= e(implode(', ', $vehicles)) ?></td></tr><?php endif; ?>
          <?php if ($p['type']): ?><tr><th><?= __('type') ?></th><td><?= e($p['type']) ?></td></tr><?php endif; ?>
          <?php if ($p['oem_reference']): ?><tr><th><?= __('oem_refs') ?></th><td><?= e($p['oem_reference']) ?></td></tr><?php endif; ?>
          <?php if ($p['kit_contents_fr']): ?><tr><th><?= __('kit_content') ?></th><td><?= nl2br(e($p['kit_contents_fr'])) ?></td></tr><?php endif; ?>
          <tr><th><?= __('availability') ?></th><td><?= __('on_request') ?></td></tr>
        </table>
      </div>
    </div>

    <?php if ($related): ?>
    <h2 style="margin-top:56px"><?= __('related') ?></h2>
    <div class="grid g4">
      <?php foreach ($related as $r):
        $rimg = $r['image'] ? url('assets/uploads/' . rawurlencode($r['image'])) : null; ?>
        <a class="card cat" href="<?= url('produit?ref=' . urlencode($r['reference'])) ?>">
          <div class="im"><?= $rimg ? '<img src="' . e($rimg) . '" alt="" loading="lazy">' : '<svg viewBox="0 0 120 120" width="62%" fill="none" stroke="#1E6548" aria-hidden="true"><circle cx="60" cy="60" r="34" stroke-width="4"/><circle cx="60" cy="60" r="8" fill="#1E6548"/></svg>' ?></div>
          <div class="b"><div class="ref"><?= e($r['reference']) ?></div><h3><?= e($r['name_fr']) ?></h3></div>
        </a>
      <?php endforeach; ?>
    </div>
    <?php endif; ?>
  </div>
</section>
<?php
$content = ob_get_clean();
$page_title = $p['reference'] . ' – ' . $p['name_fr'] . ' – TRANSTORK';
require __DIR__ . '/../includes/layout.php';
