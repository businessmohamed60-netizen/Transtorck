<?php
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/db.php';
boot_session();
$LANG = load_lang($_SESSION['lang'] ?? 'fr');

ob_start();
?>
<div class="pgh"><div class="wrap"><h1><?= __('about') ?></h1><p>Engineered components. Reliable transmission solutions.</p></div></div>
<section class="sec">
  <div class="wrap">
    <div class="grid g3">
      <div class="card" style="padding:24px">
        <h3>Qui nous servons</h3>
        <p class="mute">Ateliers de réparation de boîtes automatiques, reconditionneurs, distributeurs et techniciens.</p>
      </div>
      <div class="card" style="padding:24px">
        <h3>Notre organisation</h3>
        <p class="mute">Par constructeur, code et génération, pour que la pièce corresponde à la boîte sur votre banc.</p>
      </div>
      <div class="card" style="padding:24px">
        <h3>Notre standard</h3>
        <p class="mute">La compatibilité n'est publiée que lorsqu'elle est étayée par des données vérifiées.</p>
      </div>
    </div>
  </div>
</section>
<?php
$content = ob_get_clean();
$page_title = __('about') . ' – TRANSTORK';
require __DIR__ . '/../includes/layout.php';
