<?php
require_once __DIR__ . '/common.php';

// ----- Statistiques -----
$nb_products = (int)$pdo->query('SELECT COUNT(*) FROM products')->fetchColumn();
$nb_categories = (int)$pdo->query('SELECT COUNT(*) FROM categories')->fetchColumn();
$nb_trans = (int)$pdo->query('SELECT COUNT(*) FROM transmissions')->fetchColumn();
$nb_quotes = (int)$pdo->query('SELECT COUNT(*) FROM quote_requests')->fetchColumn();
$nb_new_quotes = (int)$pdo->query('SELECT COUNT(*) FROM quote_requests WHERE status = \'Nouveau\'')->fetchColumn();
$nb_messages = (int)$pdo->query('SELECT COUNT(*) FROM messages')->fetchColumn();
$nb_unread = (int)$pdo->query('SELECT COUNT(*) FROM messages WHERE is_read = 0')->fetchColumn();

$last_quotes = $pdo->query('SELECT * FROM quote_requests ORDER BY created_at DESC LIMIT 5')->fetchAll();

admin_header('Tableau de bord', 'dashboard');
flash();
?>
<div class="adm-top">
  <h1 style="margin:0">Tableau de bord</h1>
  <span class="mute">Bonjour <?= e($_SESSION['admin_name'] ?? 'admin') ?></span>
</div>

<div class="kpi">
  <div><strong><?= $nb_products ?></strong><?= e('Produits') ?></div>
  <div><strong><?= $nb_categories ?></strong><?= e('Catégories') ?></div>
  <div><strong><?= $nb_trans ?></strong><?= e('Boîtes référencées') ?></div>
  <div><strong><?= $nb_quotes ?></strong><?= e('Demandes de devis') ?></div>
</div>
<div class="kpi" style="grid-template-columns:repeat(3,1fr)">
  <div><strong><?= $nb_new_quotes ?></strong><?= e('Devis à traiter') ?></div>
  <div><strong><?= $nb_messages ?></strong><?= e('Messages reçus') ?></div>
  <div><strong><?= $nb_unread ?></strong><?= e('Messages non lus') ?></div>
</div>

<h3>Dernières demandes de devis</h3>
<?php if ($last_quotes): ?>
<table class="tb">
  <tr><th>N°</th><th>Date</th><th>Atelier</th><th>Contact</th><th>Statut</th></tr>
  <?php foreach ($last_quotes as $r): ?>
  <tr>
    <td><b><?= e($r['request_ref']) ?></b></td>
    <td><?= e(date('d/m/Y H:i', strtotime($r['created_at']))) ?></td>
    <td><?= e($r['workshop']) ?></td>
    <td><?= e($r['contact_name']) ?><div class="mute"><?= e($r['email']) ?></div></td>
    <td><span class="pill <?= $r['status'] === 'Nouveau' ? 'n' : '' ?>"><?= e($r['status']) ?></span></td>
  </tr>
  <?php endforeach; ?>
</table>
<?php else: ?>
<div class="empty">Aucune demande pour l'instant.</div>
<?php endif; ?>

<?php admin_footer(); ?>
