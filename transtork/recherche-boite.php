<?php
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/db.php';
boot_session();
$LANG = load_lang($_SESSION['lang'] ?? 'fr');

$q = trim($_GET['q'] ?? '');

// Recherche par constructeur, code ou véhicule
$results = [];
if ($q !== '') {
    $like = '%' . $q . '%';
    $st = $pdo->prepare('SELECT t.*, (SELECT COUNT(*) FROM product_transmission pt WHERE pt.transmission_id = t.id) AS nb_products
                         FROM transmissions t
                         WHERE t.manufacturer LIKE ? OR t.code LIKE ? OR t.vehicles LIKE ?
                         ORDER BY t.manufacturer, t.code');
    $st->execute([$like, $like, $like]);
    $results = $st->fetchAll();
}

$manufacturers = $pdo->query('SELECT DISTINCT manufacturer FROM transmissions ORDER BY manufacturer')->fetchAll(PDO::FETCH_COLUMN);
$all_trans = $pdo->query('SELECT * FROM transmissions ORDER BY manufacturer, code')->fetchAll();

ob_start();
?>
<div class="pgh">
  <div class="wrap">
    <h1><?= __('finder') ?></h1>
    <p><?= __('finder_desc') ?></p>
  </div>
</div>

<section class="sec">
  <div class="wrap">
    <div class="finder">
      <h2><?= __('finder_title') ?></h2>
      <p class="mute"><?= __('finder_desc') ?></p>
      <form method="get" class="fi" style="margin-top:18px">
        <input type="text" name="q" value="<?= e($q) ?>" placeholder="ZF, Aisin, 6HP26, BMW, Nissan…" aria-label="<?= __('search') ?>" autofocus>
        <button class="btn" type="submit"><?= __('finder') ?></button>
      </form>

      <?php if ($q !== ''): ?>
        <div class="res" style="margin-top:16px;display:grid;gap:8px">
          <?php if ($results): ?>
            <?php foreach ($results as $r): ?>
              <div class="card" style="padding:16px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
                <div>
                  <b><?= e($r['manufacturer'] . ' ' . $r['code']) ?></b>
                  <div class="mute" style="font-size:.9rem"><?= e($r['type']) ?><?= $r['vehicles'] ? ' · ' . e($r['vehicles']) : '' ?></div>
                </div>
                <a class="btn ghost sm" href="<?= url('catalogue?code=' . urlencode($r['code'])) ?>"><?= (int)$r['nb_products'] ?> <?= __('products') ?></a>
              </div>
            <?php endforeach; ?>
          <?php else: ?>
            <div class="empty"><?= __('no_product') ?></div>
          <?php endif; ?>
        </div>
      <?php endif; ?>
    </div>

    <h2 style="margin-top:48px"><?= __('by_manufacturer') ?></h2>
    <?php foreach ($manufacturers as $m): ?>
      <h3 style="margin-top:24px"><?= e($m) ?></h3>
      <div class="grid g4">
        <?php foreach ($all_trans as $t): if ($t['manufacturer'] !== $m) continue; ?>
          <a class="card" style="padding:16px" href="<?= url('recherche-boite?q=' . urlencode($t['code'])) ?>">
            <b><?= e($t['code']) ?></b>
            <div class="mute" style="font-size:.9rem"><?= e($t['type']) ?><?= $t['generation'] ? ' · ' . e($t['generation']) : '' ?></div>
          </a>
        <?php endforeach; ?>
      </div>
    <?php endforeach; ?>
  </div>
</section>
<?php
$content = ob_get_clean();
$page_title = __('finder') . ' – TRANSTORK';
require __DIR__ . '/../includes/layout.php';
