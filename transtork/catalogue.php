<?php
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/db.php';
boot_session();
$LANG = load_lang($_SESSION['lang'] ?? 'fr');

// ----- Filtres -----
$q      = trim($_GET['q'] ?? '');
$cat    = trim($_GET['cat'] ?? '');
$mfr    = trim($_GET['mfr'] ?? '');
$code   = trim($_GET['code'] ?? '');
$type   = trim($_GET['type'] ?? '');
$sort   = ($_GET['sort'] ?? 'ref') === 'name' ? 'name' : 'ref';
$page   = max(1, (int)($_GET['p'] ?? 1));
$per    = 12;

$where = [];
$args = [];
if ($q !== '')   { $where[] = '(p.reference LIKE ? OR p.name_fr LIKE ? OR p.name_en LIKE ? OR p.oem_reference LIKE ?)'; $like = '%' . $q . '%'; array_push($args, $like, $like, $like, $like); }
if ($cat !== '') { $where[] = 'c.slug = ?'; $args[] = $cat; }
if ($mfr !== '') { $where[] = 'p.id IN (SELECT product_id FROM product_transmission pt JOIN transmissions t ON t.id = pt.transmission_id WHERE t.manufacturer = ?)'; $args[] = $mfr; }
if ($code !== ''){ $where[] = 'p.id IN (SELECT product_id FROM product_transmission pt JOIN transmissions t ON t.id = pt.transmission_id WHERE t.code = ?)'; $args[] = $code; }
if ($type !== ''){ $where[] = 'p.id IN (SELECT product_id FROM product_transmission pt JOIN transmissions t ON t.id = pt.transmission_id WHERE t.type = ?)'; $args[] = $type; }
$whereSql = $where ? 'WHERE ' . implode(' AND ', $where) : '';

// Compte total
$st = $pdo->prepare('SELECT COUNT(*) FROM products p LEFT JOIN categories c ON c.id = p.category_id ' . $whereSql);
$st->execute($args);
$total = (int)$st->fetchColumn();
$pages = max(1, ceil($total / $per));
$page = min($page, $pages);
$offset = ($page - 1) * $per;

$orderBy = $sort === 'name' ? 'p.name_fr' : 'p.reference';
$st = $pdo->prepare('SELECT p.*, c.slug AS cat_slug, c.name_fr AS cat_name FROM products p LEFT JOIN categories c ON c.id = p.category_id ' . $whereSql . " ORDER BY $orderBy LIMIT $per OFFSET $offset");
$st->execute($args);
$products = $st->fetchAll();

// Options des filtres
$manufacturers = $pdo->query('SELECT DISTINCT manufacturer FROM transmissions ORDER BY manufacturer')->fetchAll(PDO::FETCH_COLUMN);
$codes         = $pdo->query('SELECT DISTINCT code FROM transmissions ORDER BY code')->fetchAll(PDO::FETCH_COLUMN);
$types         = $pdo->query('SELECT DISTINCT type FROM transmissions ORDER BY type')->fetchAll(PDO::FETCH_COLUMN);
$cats          = $pdo->query('SELECT slug, name_fr FROM categories ORDER BY sort_order')->fetchAll();

function build_url($over = []) {
    $params = array_merge($_GET, $over);
    $params = array_filter($params, function ($v) { return $v !== '' && $v !== null; });
    return url('catalogue' . ($params ? '?' . http_build_query($params) : ''));
}

ob_start();
?>
<div class="pgh">
  <div class="wrap">
    <h1><?= __('catalogue') ?></h1>
    <p><?= $total ?> <?= __('results') ?></p>
  </div>
</div>

<section class="sec">
  <div class="wrap cat-layout">
    <aside class="side">
      <h3><?= __('filters') ?></h3>
      <form method="get" action="<?= url('catalogue') ?>" id="filterForm">
        <label><?= __('manufacturer') ?>
          <select name="mfr" onchange="this.form.submit()">
            <option value=""><?= __('any') ?></option>
            <?php foreach ($manufacturers as $m): ?>
              <option value="<?= e($m) ?>" <?= $mfr === $m ? 'selected' : '' ?>><?= e($m) ?></option>
            <?php endforeach; ?>
          </select>
        </label>
        <label><?= __('code') ?>
          <select name="code" onchange="this.form.submit()">
            <option value=""><?= __('any') ?></option>
            <?php foreach ($codes as $c): ?>
              <option value="<?= e($c) ?>" <?= $code === $c ? 'selected' : '' ?>><?= e($c) ?></option>
            <?php endforeach; ?>
          </select>
        </label>
        <label><?= __('type') ?>
          <select name="type" onchange="this.form.submit()">
            <option value=""><?= __('any') ?></option>
            <?php foreach ($types as $t): ?>
              <option value="<?= e($t) ?>" <?= $type === $t ? 'selected' : '' ?>><?= e($t) ?></option>
            <?php endforeach; ?>
          </select>
        </label>
        <label><?= __('category') ?>
          <select name="cat" onchange="this.form.submit()">
            <option value=""><?= __('any') ?></option>
            <?php foreach ($cats as $c): ?>
              <option value="<?= e($c['slug']) ?>" <?= $cat === $c['slug'] ? 'selected' : '' ?>><?= e($c['name_fr']) ?></option>
            <?php endforeach; ?>
          </select>
        </label>
        <input type="hidden" name="q" value="<?= e($q) ?>">
        <a class="btn ghost sm" href="<?= url('catalogue') ?>" style="text-align:center"><?= __('clear') ?></a>
      </form>
    </aside>

    <div>
      <form class="bar" method="get" action="<?= url('catalogue') ?>">
        <input type="search" name="q" value="<?= e($q) ?>" placeholder="<?= __('search') ?>">
        <?php foreach (['cat' => $cat, 'mfr' => $mfr, 'code' => $code, 'type' => $type] as $k => $v): ?>
          <?php if ($v): ?><input type="hidden" name="<?= e($k) ?>" value="<?= e($v) ?>"><?php endif; ?>
        <?php endforeach; ?>
        <label class="mute" style="font-size:.85rem"><?= __('sort') ?>
          <select name="sort" onchange="this.form.submit()">
            <option value="ref" <?= $sort === 'ref' ? 'selected' : '' ?>><?= __('sort_ref') ?></option>
            <option value="name" <?= $sort === 'name' ? 'selected' : '' ?>><?= __('sort_name') ?></option>
          </select>
        </label>
        <button class="btn sm" type="submit">&#8981;</button>
      </form>

      <?php if (!$products): ?>
        <div class="empty"><h3><?= __('no_product') ?></h3><p><?= __('no_product_hint') ?></p><a class="btn" href="<?= url('catalogue') ?>"><?= __('clear') ?></a></div>
      <?php else: ?>
        <div class="grid g3">
          <?php foreach ($products as $p):
            $img = $p['image'] ? url('assets/uploads/' . rawurlencode($p['image'])) : null;
            $inQuote = false;
            foreach ($_SESSION['quote'] ?? [] as $qq) { if ($qq['ref'] === $p['reference']) { $inQuote = true; break; } } ?>
            <article class="card cat">
              <a href="<?= url('produit?ref=' . urlencode($p['reference'])) ?>">
                <div class="im"><?= $img ? '<img src="' . e($img) . '" alt="' . e($p['name_fr']) . '" loading="lazy">' : '<svg viewBox="0 0 120 120" width="62%" fill="none" stroke="#1E6548" aria-hidden="true"><circle cx="60" cy="60" r="44" stroke-width="12" stroke-dasharray="10" opacity=".35"/><circle cx="60" cy="60" r="34" stroke-width="4"/><circle cx="60" cy="60" r="8" fill="#1E6548"/></svg>' ?></div>
              </a>
              <div class="b">
                <div class="ref"><?= e($p['reference']) ?></div>
                <h3><?= e($p['name_fr']) ?></h3>
                <?php if ($p['cat_name']): ?><div class="mute" style="font-size:.88rem"><?= e($p['cat_name']) ?></div><?php endif; ?>
                <div class="act" style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
                  <a class="btn ghost sm" href="<?= url('produit?ref=' . urlencode($p['reference'])) ?>"><?= __('view') ?></a>
                  <button class="btn sm" data-add-quote="<?= e($p['reference']) ?>" data-added="Ajouté au devis" <?= $inQuote ? 'disabled' : '' ?>><?= $inQuote ? __('in_quote') : __('add_quote') ?></button>
                </div>
              </div>
            </article>
          <?php endforeach; ?>
        </div>

        <?php if ($pages > 1): ?>
        <p style="text-align:center;margin-top:28px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap">
          <?php for ($i = 1; $i <= $pages; $i++): ?>
            <a class="btn <?= $i === $page ? '' : 'ghost' ?> sm" href="<?= e(build_url(['p' => $i])) ?>"><?= $i ?></a>
          <?php endfor; ?>
        </p>
        <?php endif; ?>
      <?php endif; ?>
    </div>
  </div>
</section>
<?php
$content = ob_get_clean();
$page_title = __('catalogue') . ' – TRANSTORK';
require __DIR__ . '/../includes/layout.php';
