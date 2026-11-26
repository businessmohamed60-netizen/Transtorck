<?php
require_once __DIR__ . '/common.php';

// ----- Suppression -----
if (isset($_GET['delete'])) {
    $id = (int)$_GET['delete'];
    $st = $pdo->prepare('SELECT COUNT(*) FROM products WHERE category_id = ?');
    $st->execute([$id]);
    if ((int)$st->fetchColumn() > 0) {
        flash_err('Impossible de supprimer : des produits utilisent cette catégorie.');
    } else {
        $pdo->prepare('DELETE FROM categories WHERE id = ?')->execute([$id]);
        flash_ok('Catégorie supprimée.');
    }
    redirect('admin/index.php?tab=categories');
}

// ----- Enregistrement -----
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['save'])) {
    $id = (int)($_POST['id'] ?? 0);
    $name_fr = trim($_POST['name_fr'] ?? '');
    $name_en = trim($_POST['name_en'] ?? '');
    $name_ar = trim($_POST['name_ar'] ?? '');
    $desc_fr = trim($_POST['description_fr'] ?? '');
    $sort = (int)($_POST['sort_order'] ?? 0);
    $slug = slugify($name_fr);

    if ($name_fr === '') {
        flash_err('Le nom (FR) est obligatoire.');
    } else {
        try {
            $st = $pdo->prepare('SELECT image FROM categories WHERE id = ?');
            $st->execute([$id]);
            $cur = $st->fetch();
            $img = upload_image('image', 'cat') ?: ($cur['image'] ?? null);

            if ($id) {
                $pdo->prepare('UPDATE categories SET slug=?, name_fr=?, name_en=?, name_ar=?, description_fr=?, sort_order=?, image=? WHERE id=?')
                    ->execute([$slug, $name_fr, $name_en, $name_ar, $desc_fr, $sort, $img, $id]);
            } else {
                $pdo->prepare('INSERT INTO categories (slug, name_fr, name_en, name_ar, description_fr, sort_order, image) VALUES (?,?,?,?,?,?,?)')
                    ->execute([$slug, $name_fr, $name_en, $name_ar, $desc_fr, $sort, $img]);
            }
            flash_ok('Catégorie enregistrée.');
        } catch (Exception $ex) {
            flash_err('Erreur : ' . $ex->getMessage());
        }
    }
    redirect('admin/index.php?tab=categories');
}

$edit_id = isset($_GET['edit']) ? (int)$_GET['edit'] : 0;
if ($edit_id) {
    $st = $pdo->prepare('SELECT * FROM categories WHERE id = ?');
    $st->execute([$edit_id]);
    $c = $st->fetch();
    if (!$c) redirect('admin/index.php?tab=categories');
} else {
    $c = ['id' => 0, 'slug' => '', 'name_fr' => '', 'name_en' => '', 'name_ar' => '', 'description_fr' => '', 'sort_order' => 0, 'image' => null];
}

$cats = $pdo->query('SELECT c.*, (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id) AS nb FROM categories c ORDER BY c.sort_order, c.name_fr')->fetchAll();

admin_header('Catégories', 'categories');
flash();
?>
<div class="adm-top"><h1 style="margin:0">Catégories de produits</h1></div>

<div style="display:grid;grid-template-columns:1fr 380px;gap:24px;align-items:start">
  <table class="tb">
    <tr><th>Ordre</th><th>Nom (FR)</th><th>Slug</th><th>Produits</th><th></th></tr>
    <?php foreach ($cats as $row): ?>
    <tr>
      <td><?= (int)$row['sort_order'] ?></td>
      <td><b><?= e($row['name_fr']) ?></b></td>
      <td class="mute"><?= e($row['slug']) ?></td>
      <td><?= (int)$row['nb'] ?></td>
      <td style="white-space:nowrap">
        <a class="btn ghost sm" href="?tab=categories&edit=<?= (int)$row['id'] ?>">Modifier</a>
        <a class="btn danger sm" href="?tab=categories&delete=<?= (int)$row['id'] ?>" onclick="return confirm('Supprimer cette catégorie ?')">Supprimer</a>
      </td>
    </tr>
    <?php endforeach; ?>
  </table>

  <form method="post" enctype="multipart/form-data" class="panel">
    <h3><?= $edit_id ? 'Modifier la catégorie' : 'Nouvelle catégorie' ?></h3>
    <input type="hidden" name="id" value="<?= (int)$c['id'] ?>">
    <label class="fld">Nom (FR) *<input type="text" name="name_fr" required value="<?= e($c['name_fr']) ?>"></label>
    <label class="fld">Nom (EN)<input type="text" name="name_en" value="<?= e($c['name_en']) ?>"></label>
    <label class="fld">Nom (AR)<input type="text" name="name_ar" dir="rtl" value="<?= e($c['name_ar']) ?>"></label>
    <label class="fld">Description (FR)<textarea name="description_fr" rows="2"><?= e($c['description_fr']) ?></textarea></label>
    <label class="fld">Ordre d'affichage<input type="number" name="sort_order" value="<?= (int)$c['sort_order'] ?>"></label>
    <label class="fld">Image<input type="file" name="image" accept="image/*"></label>
    <button class="btn" type="submit" name="save" value="1">Enregistrer</button>
    <?php if ($edit_id): ?><a class="btn ghost" href="?tab=categories">Nouvelle catégorie</a><?php endif; ?>
  </form>
</div>

<?php admin_footer(); ?>
