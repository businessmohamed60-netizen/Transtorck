<?php
require_once __DIR__ . '/common.php';

// ----- Suppression -----
if (isset($_GET['delete'])) {
    $id = (int)$_GET['delete'];
    $pdo->prepare('DELETE FROM product_transmission WHERE transmission_id = ?')->execute([$id]);
    $pdo->prepare('DELETE FROM transmissions WHERE id = ?')->execute([$id]);
    flash_ok('Boîte supprimée.');
    redirect('admin/index.php?tab=transmissions');
}

// ----- Enregistrement -----
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['save'])) {
    $id = (int)($_POST['id'] ?? 0);
    $manufacturer = trim($_POST['manufacturer'] ?? '');
    $code = trim($_POST['code'] ?? '');
    $type = trim($_POST['type'] ?? '');
    $generation = trim($_POST['generation'] ?? '');
    $vehicles = trim($_POST['vehicles'] ?? '');
    $desc = trim($_POST['description_fr'] ?? '');

    if ($manufacturer === '' || $code === '') {
        flash_err('Constructeur et code sont obligatoires.');
    } else {
        $st = $pdo->prepare('SELECT id FROM transmissions WHERE manufacturer = ? AND code = ? AND id != ?');
        $st->execute([$manufacturer, $code, $id]);
        if ($st->fetch()) {
            flash_err('Cette combinaison constructeur + code existe déjà.');
        } else {
            if ($id) {
                $pdo->prepare('UPDATE transmissions SET manufacturer=?, code=?, type=?, generation=?, vehicles=?, description_fr=? WHERE id=?')
                    ->execute([$manufacturer, $code, $type, $generation, $vehicles, $desc, $id]);
            } else {
                $pdo->prepare('INSERT INTO transmissions (manufacturer, code, type, generation, vehicles, description_fr) VALUES (?,?,?,?,?,?)')
                    ->execute([$manufacturer, $code, $type, $generation, $vehicles, $desc]);
            }
            flash_ok('Boîte enregistrée.');
        }
    }
    redirect('admin/index.php?tab=transmissions');
}

$edit_id = isset($_GET['edit']) ? (int)$_GET['edit'] : 0;
if ($edit_id) {
    $st = $pdo->prepare('SELECT * FROM transmissions WHERE id = ?');
    $st->execute([$edit_id]);
    $t = $st->fetch();
    if (!$t) redirect('admin/index.php?tab=transmissions');
} else {
    $t = ['id' => 0, 'manufacturer' => '', 'code' => '', 'type' => 'AT', 'generation' => '', 'vehicles' => '', 'description_fr' => ''];
}

$rows = $pdo->query('SELECT t.*, (SELECT COUNT(*) FROM product_transmission pt WHERE pt.transmission_id = t.id) AS nb FROM transmissions t ORDER BY t.manufacturer, t.code')->fetchAll();

admin_header('Boîtes (codes)', 'transmissions');
flash();
?>
<div class="adm-top"><h1 style="margin:0">Boîtes automatiques (codes)</h1></div>

<div style="display:grid;grid-template-columns:1fr 380px;gap:24px;align-items:start">
  <table class="tb">
    <tr><th>Constructeur</th><th>Code</th><th>Type</th><th>Gén.</th><th>Véhicules</th><th>Produits</th><th></th></tr>
    <?php foreach ($rows as $r): ?>
    <tr>
      <td><b><?= e($r['manufacturer']) ?></b></td>
      <td><?= e($r['code']) ?></td>
      <td><?= e($r['type']) ?></td>
      <td><?= e($r['generation']) ?></td>
      <td class="mute"><?= e($r['vehicles']) ?></td>
      <td><?= (int)$r['nb'] ?></td>
      <td style="white-space:nowrap">
        <a class="btn ghost sm" href="?tab=transmissions&edit=<?= (int)$r['id'] ?>">Modifier</a>
        <a class="btn danger sm" href="?tab=transmissions&delete=<?= (int)$r['id'] ?>" onclick="return confirm('Supprimer cette boîte ?')">Supprimer</a>
      </td>
    </tr>
    <?php endforeach; ?>
  </table>

  <form method="post" class="panel">
    <h3><?= $edit_id ? 'Modifier la boîte' : 'Nouvelle boîte' ?></h3>
    <input type="hidden" name="id" value="<?= (int)$t['id'] ?>">
    <label class="fld">Constructeur (ZF, Aisin…) *<input type="text" name="manufacturer" required value="<?= e($t['manufacturer']) ?>"></label>
    <label class="fld">Code boîte (6HP26…) *<input type="text" name="code" required value="<?= e($t['code']) ?>"></label>
    <label class="fld">Type
      <select name="type">
        <?php foreach (['AT', 'CVT', 'DCT'] as $ty): ?>
          <option value="<?= $ty ?>" <?= $t['type'] === $ty ? 'selected' : '' ?>><?= $ty ?></option>
        <?php endforeach; ?>
      </select>
    </label>
    <label class="fld">Génération<input type="text" name="generation" value="<?= e($t['generation']) ?>"></label>
    <label class="fld">Véhicules compatibles (séparés par des virgules)<input type="text" name="vehicles" value="<?= e($t['vehicles']) ?>"></label>
    <label class="fld">Description (FR)<textarea name="description_fr" rows="3"><?= e($t['description_fr']) ?></textarea></label>
    <button class="btn" type="submit" name="save" value="1">Enregistrer</button>
    <?php if ($edit_id): ?><a class="btn ghost" href="?tab=transmissions">Nouvelle boîte</a><?php endif; ?>
  </form>
</div>

<?php admin_footer(); ?>
