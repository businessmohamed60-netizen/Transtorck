<?php
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/db.php';
boot_session();
$LANG = load_lang($_SESSION['lang'] ?? 'fr');

$docs = $pdo->query('SELECT * FROM docs WHERE published = 1 ORDER BY sort_order, id')->fetchAll();

ob_start();
?>
<div class="pgh"><div class="wrap"><h1><?= __('lib_title') ?></h1><p><?= __('lib_desc') ?></p></div></div>
<section class="sec">
  <div class="wrap">
    <?php if ($docs): ?>
    <div class="grid g3">
      <?php foreach ($docs as $d): ?>
        <div class="card" style="padding:24px">
          <h3><?= e($d['title_fr']) ?></h3>
          <p class="mute"><?= e($d['description_fr']) ?></p>
          <?php if ($d['file_path']): ?>
            <a class="btn ghost sm" href="<?= url('assets/uploads/' . rawurlencode($d['file_path'])) ?>" target="_blank" rel="noopener"><?= __('view') ?></a>
          <?php endif; ?>
        </div>
      <?php endforeach; ?>
    </div>
    <?php else: ?>
    <div class="empty">Aucun document pour le moment.</div>
    <?php endif; ?>
  </div>
</section>
<?php
$content = ob_get_clean();
$page_title = __('lib_title') . ' – TRANSTORK';
require __DIR__ . '/../includes/layout.php';
