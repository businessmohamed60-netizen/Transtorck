<?php
require_once __DIR__ . '/common.php';

// ----- Ordre / suppression -----
if (isset($_GET['delete'])) {
    $id = (int)$_GET['delete'];
    $st = $pdo->prepare('SELECT image FROM slides WHERE id = ?');
    $st->execute([$id]);
    if ($row = $st->fetch()) {
        delete_image($row['image']);
        $pdo->prepare('DELETE FROM slides WHERE id = ?')->execute([$id]);
        flash_ok('Slide supprimé.');
    }
    redirect('admin/index.php?tab=slides');
}

if (isset($_GET['up'])) {
    $id = (int)$_GET['up'];
    $st = $pdo->prepare('SELECT sort_order FROM slides WHERE id = ?');
    $st->execute([$id]);
    if ($row = $st->fetch()) {
        $pdo->prepare('UPDATE slides SET sort_order = sort_order - 1 WHERE id = ?')->execute([$id]);
    }
    redirect('admin/index.php?tab=slides');
}

// ----- Enregistrement -----
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['save'])) {
    $id = (int)($_POST['id'] ?? 0);
    $title_fr = trim($_POST['title_fr'] ?? '');
    $title_en = trim($_POST['title_en'] ?? '');
    $text_fr = trim($_POST['text_fr'] ?? '');
    $link_label = trim($_POST['link_label_fr'] ?? '');
    $link_url = trim($_POST['link_url'] ?? '');
    $published = isset($_POST['published']) ? 1 : 0;
    $is_first = isset($_POST['is_first']) ? 1 : 0;

    $st = $pdo->prepare('SELECT image FROM slides WHERE id = ?');
    $st->execute([$id]);
    $cur = $st->fetch();
    try {
        $img = upload_image('image', 'slide') ?: ($cur['image'] ?? null);
        if ($id) {
            $pdo->prepare('UPDATE slides SET title_fr=?, title_en=?, text_fr=?, link_label_fr=?, link_url=?, published=?, is_first=?, image=? WHERE id=?')
                ->execute([$title_fr, $title_en, $text_fr, $link_label, $link_url, $published, $is_first, $img, $id]);
        } else {
            $pdo->prepare('INSERT INTO slides (title_fr, title_en, text_fr, link_label_fr, link_url, published, is_first, image, sort_order) VALUES (?,?,?,?,?,?,?,?,0)')
                ->execute([$title_fr, $title_en, $text_fr, $link_label, $link_url, $published, $is_first, $img]);
        }
        // Un seul slide "premier"
        if ($is_first && $id) {
            $pdo->exec('UPDATE slides SET is_first = 0 WHERE id != ' . $id);
        }
        flash_ok('Slide enregistré.');
    } catch (Exception $ex) {
        flash_err('Erreur : ' . $ex->getMessage());
    }
    redirect('admin/index.php?tab=slides');
}

$edit_id = isset($_GET['edit']) ? (int)$_GET['edit'] : 0;
if ($edit_id) {
    $st = $pdo->prepare('SELECT * FROM slides WHERE id = ?');
    $st->execute([$edit_id]);
    $s = $st->fetch();
    if (!$s) redirect('admin/index.php?tab=slides');
} else {
    $s = ['id' => 0, 'title_fr' => '', 'title_en' => '', 'text_fr' => '', 'link_label_fr' => '', 'link_url' => '', 'published' => 1, 'is_first' => 0, 'image' => null];
}

$slides = $pdo->query('SELECT * FROM slides ORDER BY is_first DESC, sort_order, id')->fetchAll();

admin_header('Slides accueil', 'slides');
flash();
?>
<div class="adm-top"><h1 style="margin:0">Slides de la page d'accueil</h1></div>

<div style="display:grid;grid-template-columns:1fr 380px;gap:24px;align-items:start">
  <table class="tb">
    <tr><th>Aperçu</th><th>Titre</th><th>Publié</th><th></th></tr>
    <?php foreach ($slides as $sl): ?>
    <tr>
      <td><?php if ($sl['image']): ?><img class="thumb-sm" style="width:100px;height:56px" src="<?= url('assets/uploads/' . rawurlencode($sl['image'])) ?>" alt=""><?php else: ?><span class="pill">sans image</span><?php endif; ?></td>
      <td><b><?= e($sl['title_fr']) ?></b><?= $sl['is_first'] ? ' <span class="pill n">slide principal</span>' : '' ?></td>
      <td><?= $sl['published'] ? 'Oui' : 'Non' ?></td>
      <td style="white-space:nowrap">
        <a class="btn ghost sm" href="?tab=slides&edit=<?= (int)$sl['id'] ?>">Modifier</a>
        <?php if (!$sl['is_first']): ?><a class="btn ghost sm" href="?tab=slides&up=<?= (int)$sl['id'] ?>">Monter</a><?php endif; ?>
        <a class="btn danger sm" href="?tab=slides&delete=<?= (int)$sl['id'] ?>" onclick="return confirm('Supprimer ce slide ?')">Supprimer</a>
      </td>
    </tr>
    <?php endforeach; ?>
  </table>

  <form method="post" enctype="multipart/form-data" class="panel">
    <h3><?= $edit_id ? 'Modifier le slide' : 'Nouveau slide' ?></h3>
    <input type="hidden" name="id" value="<?= (int)$s['id'] ?>">
    <label class="fld">Titre (FR)<input type="text" name="title_fr" value="<?= e($s['title_fr']) ?>"></label>
    <label class="fld">Titre (EN)<input type="text" name="title_en" value="<?= e($s['title_en']) ?>"></label>
    <label class="fld">Texte (FR)<textarea name="text_fr" rows="3"><?= e($s['text_fr']) ?></textarea></label>
    <label class="fld">Libellé du bouton<input type="text" name="link_label_fr" value="<?= e($s['link_label_fr']) ?>" placeholder="Voir le catalogue"></label>
    <label class="fld">Lien du bouton<input type="text" name="link_url" value="<?= e($s['link_url']) ?>" placeholder="<?= e(url('catalogue')) ?>"></label>
    <label class="fld">Image de fond (paysage conseillé)<input type="file" name="image" accept="image/*"></label>
    <label class="fld" style="flex-direction:row;align-items:center;gap:10px">
      <input type="checkbox" name="published" value="1" <?= $s['published'] ? 'checked' : '' ?> style="width:auto"> Publié
    </label>
    <label class="fld" style="flex-direction:row;align-items:center;gap:10px">
      <input type="checkbox" name="is_first" value="1" <?= $s['is_first'] ? 'checked' : '' ?> style="width:auto"> Slide principal (grand titre d'accueil)
    </label>
    <button class="btn" type="submit" name="save" value="1">Enregistrer</button>
    <?php if ($edit_id): ?><a class="btn ghost" href="?tab=slides">Nouveau slide</a><?php endif; ?>
  </form>
</div>

<?php admin_footer(); ?>
