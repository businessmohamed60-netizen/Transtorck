<?php
require_once __DIR__ . '/common.php';

$edit_id = isset($_GET['edit']) ? (int)$_GET['edit'] : 0;
$is_new = isset($_GET['new']);
$cats = $pdo->query('SELECT id, name_fr FROM categories ORDER BY sort_order')->fetchAll();
$all_trans = $pdo->query('SELECT id, manufacturer, code FROM transmissions ORDER BY manufacturer, code')->fetchAll();

// ----- Suppression -----
if (isset($_GET['delete'])) {
    $id = (int)$_GET['delete'];
    $st = $pdo->prepare('SELECT image, image2, image3 FROM products WHERE id = ?');
    $st->execute([$id]);
    if ($row = $st->fetch()) {
        delete_image($row['image']); delete_image($row['image2']); delete_image($row['image3']);
        $pdo->prepare('DELETE FROM product_transmission WHERE product_id = ?')->execute([$id]);
        $pdo->prepare('DELETE FROM products WHERE id = ?')->execute([$id]);
        flash_ok('Produit supprimé.');
    }
    redirect('admin/index.php?tab=products');
}

// ----- Enregistrement (création / modification) -----
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['save'])) {
    $id = (int)($_POST['id'] ?? 0);
    $reference = trim($_POST['reference'] ?? '');
    $name_fr = trim($_POST['name_fr'] ?? '');
    $name_en = trim($_POST['name_en'] ?? '');
    $name_ar = trim($_POST['name_ar'] ?? '');
    $category_id = (int)($_POST['category_id'] ?? 0) ?: null;
    $oem = trim($_POST['oem_reference'] ?? '');
    $desc_fr = trim($_POST['description_fr'] ?? '');
    $kit = trim($_POST['kit_contents_fr'] ?? '');
    $featured = isset($_POST['featured']) ? 1 : 0;
    $trans_ids = array_map('intval', $_POST['trans'] ?? []);

    if ($reference === '' || $name_fr === '') {
        flash_err('La référence et le nom (FR) sont obligatoires.');
    } else {
        // Unicité de la référence
        $st = $pdo->prepare('SELECT id FROM products WHERE reference = ? AND id != ?');
        $st->execute([$reference, $id]);
        if ($st->fetch()) {
            flash_err('Cette référence existe déjà.');
        } else {
            try {
                $img1 = $is_new || $id === 0 ? null : null;
                if ($id) {
                    $st = $pdo->prepare('SELECT image, image2, image3 FROM products WHERE id = ?');
                    $st->execute([$id]);
                    $cur = $st->fetch() ?: ['image' => null, 'image2' => null, 'image3' => null];
                } else {
                    $cur = ['image' => null, 'image2' => null, 'image3' => null];
                }
                $img1 = upload_image('image', 'prod') ?: $cur['image'];
                $img2 = upload_image('image2', 'prod-b') ?: $cur['image2'];
                $img3 = upload_image('image3', 'prod-c') ?: $cur['image3'];

                if ($id) {
                    $st = $pdo->prepare('UPDATE products SET reference=?, name_fr=?, name_en=?, name_ar=?, category_id=?, oem_reference=?, description_fr=?, kit_contents_fr=?, featured=?, image=?, image2=?, image3=? WHERE id=?');
                    $st->execute([$reference, $name_fr, $name_en, $name_ar, $category_id, $oem, $desc_fr, $kit, $featured, $img1, $img2, $img3, $id]);
                } else {
                    $st = $pdo->prepare('INSERT INTO products (reference, name_fr, name_en, name_ar, category_id, oem_reference, description_fr, kit_contents_fr, featured, image, image2, image3) VALUES (?,?,?,?,?,?,?,?,?,?,?,?)');
                    $st->execute([$reference, $name_fr, $name_en, $name_ar, $category_id, $oem, $desc_fr, $kit, $featured, $img1, $img2, $img3]);
                    $id = (int)$pdo->lastInsertId();
                }
                // Compatibilités
                $pdo->prepare('DELETE FROM product_transmission WHERE product_id = ?')->execute([$id]);
                $sti = $pdo->prepare('INSERT INTO product_transmission (product_id, transmission_id) VALUES (?,?)');
                foreach ($trans_ids as $tid) $sti->execute([$id, $tid]);

                flash_ok('Produit enregistré.');
                redirect('admin/index.php?tab=products');
            } catch (RuntimeException $ex) {
                flash_err($ex->getMessage());
            } catch (Exception $ex) {
                flash_err('Erreur : ' . $ex->getMessage());
            }
        }
    }
}

// ----- Données du formulaire -----
if ($edit_id) {
    $st = $pdo->prepare('SELECT * FROM products WHERE id = ?');
    $st->execute([$edit_id]);
    $p = $st->fetch();
    if (!$p) { redirect('admin/index.php?tab=products'); }
    $st = $pdo->prepare('SELECT transmission_id FROM product_transmission WHERE product_id = ?');
    $st->execute([$edit_id]);
    $sel_trans = $st->fetchAll(PDO::FETCH_COLUMN);
} else {
    $p = [
        'id' => 0, 'reference' => '', 'name_fr' => '', 'name_en' => '', 'name_ar' => '',
        'category_id' => null, 'oem_reference' => '', 'description_fr' => '',
        'kit_contents_fr' => '', 'featured' => 0, 'image' => null, 'image2' => null, 'image3' => null,
    ];
    $sel_trans = [];
}

$show_form = $is_new || $edit_id;
if (!$show_form) {
    $products = $pdo->query('SELECT p.*, c.name_fr AS cat_name FROM products p LEFT JOIN categories c ON c.id = p.category_id ORDER BY p.reference')->fetchAll();
}

admin_header($show_form ? ($edit_id ? 'Modifier un produit' : 'Nouveau produit') : 'Produits', 'products');
flash();

if ($show_form): ?>
<h1><?= $edit_id ? 'Modifier : ' . e($p['reference']) : 'Nouveau produit' ?></h1>
<form method="post" enctype="multipart/form-data" class="panel" style="max-width:860px">
  <input type="hidden" name="id" value="<?= (int)$p['id'] ?>">
  <div class="frm">
    <label class="fld">Référence TRANSTORK *<input type="text" name="reference" required value="<?= e($p['reference']) ?>"></label>
    <label class="fld">Référence OEM<input type="text" name="oem_reference" value="<?= e($p['oem_reference']) ?>"></label>
    <label class="fld">Nom (FR) *<input type="text" name="name_fr" required value="<?= e($p['name_fr']) ?>"></label>
    <label class="fld">Nom (EN)<input type="text" name="name_en" value="<?= e($p['name_en']) ?>"></label>
    <label class="fld">Nom (AR)<input type="text" name="name_ar" dir="rtl" value="<?= e($p['name_ar']) ?>"></label>
    <label class="fld">Catégorie
      <select name="category_id">
        <option value="">—</option>
        <?php foreach ($cats as $c): ?>
          <option value="<?= (int)$c['id'] ?>" <?= (int)$p['category_id'] === (int)$c['id'] ? 'selected' : '' ?>><?= e($c['name_fr']) ?></option>
        <?php endforeach; ?>
      </select>
    </label>
    <label class="fld full">Description (FR)<textarea name="description_fr" rows="4"><?= e($p['description_fr']) ?></textarea></label>
    <label class="fld full">Contenu du kit (FR)<textarea name="kit_contents_fr" rows="3"><?= e($p['kit_contents_fr']) ?></textarea></label>
    <label class="fld">Image principale (1 Mo max, jpg/png/webp)
      <input type="file" name="image" accept="image/*">
      <?php if ($p['image']): ?><img src="<?= url('assets/uploads/' . rawurlencode($p['image'])) ?>" alt="" class="thumb-sm" style="margin-top:6px"><?php endif; ?>
    </label>
    <label class="fld">Image 2<input type="file" name="image2" accept="image/*"><?php if ($p['image2']): ?><img src="<?= url('assets/uploads/' . rawurlencode($p['image2'])) ?>" alt="" class="thumb-sm" style="margin-top:6px"><?php endif; ?></label>
    <label class="fld">Image 3<input type="file" name="image3" accept="image/*"><?php if ($p['image3']): ?><img src="<?= url('assets/uploads/' . rawurlencode($p['image3'])) ?>" alt="" class="thumb-sm" style="margin-top:6px"><?php endif; ?></label>
    <label class="fld full" style="flex-direction:row;align-items:center;gap:10px">
      <input type="checkbox" name="featured" value="1" <?= $p['featured'] ? 'checked' : '' ?> style="width:auto">
      Produit à la une (affiché sur la page d'accueil)
    </label>
    <label class="fld full">Boîtes compatibles
      <select name="trans[]" multiple size="8" style="padding:8px">
        <?php foreach ($all_trans as $t): ?>
          <option value="<?= (int)$t['id'] ?>" <?= in_array((string)$t['id'], (array)$sel_trans, true) || in_array((int)$t['id'], (array)$sel_trans, true) ? 'selected' : '' ?>><?= e($t['manufacturer'] . ' ' . $t['code']) ?></option>
        <?php endforeach; ?>
      </select>
    </label>
  </div>
  <p style="display:flex;gap:10px">
    <button class="btn" type="submit" name="save" value="1">Enregistrer</button>
    <a class="btn ghost" href="?tab=products">Annuler</a>
  </p>
</form>

<?php else: ?>
<div class="adm-top">
  <h1 style="margin:0">Produits</h1>
  <a class="btn sm" href="?tab=products&new=1">+ Ajouter un produit</a>
</div>
<table class="tb">
  <tr><th>Image</th><th>Référence</th><th>Nom (FR)</th><th>Catégorie</th><th>OEM</th><th>À la une</th><th></th></tr>
  <?php foreach ($products as $pr): ?>
  <tr>
    <td><?php if ($pr['image']): ?><img class="thumb-sm" src="<?= url('assets/uploads/' . rawurlencode($pr['image'])) ?>" alt=""><?php else: ?><span class="pill">—</span><?php endif; ?></td>
    <td><b><?= e($pr['reference']) ?></b></td>
    <td><?= e($pr['name_fr']) ?></td>
    <td><?= e($pr['cat_name'] ?? '—') ?></td>
    <td><?= e($pr['oem_reference']) ?></td>
    <td><?= $pr['featured'] ? '★' : '' ?></td>
    <td style="white-space:nowrap">
      <a class="btn ghost sm" href="?tab=products&edit=<?= (int)$pr['id'] ?>">Modifier</a>
      <a class="btn danger sm" href="?tab=products&delete=<?= (int)$pr['id'] ?>" onclick="return confirm('Supprimer ce produit ?')">Supprimer</a>
    </td>
  </tr>
  <?php endforeach; ?>
</table>
<?php endif; ?>

<?php admin_footer(); ?>
