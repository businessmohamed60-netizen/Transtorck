<?php
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/db.php';
boot_session();
$LANG = load_lang($_SESSION['lang'] ?? 'fr');

$done_ref = $_SESSION['quote_done'] ?? null;
unset($_SESSION['quote_done']);
$errors = [];

// Soumission de la demande de devis
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['send_quote'])) {
    if (!csrf_check($_POST['csrf'] ?? '')) {
        $errors[] = 'Session expirée, veuillez réessayer.';
    }
    $workshop = trim($_POST['workshop'] ?? '');
    $name     = trim($_POST['contact_name'] ?? '');
    $email    = trim($_POST['email'] ?? '');
    $phone    = trim($_POST['phone'] ?? '');
    $comments = trim($_POST['comments'] ?? '');

    if ($workshop === '') $errors[] = 'Le nom de l\'atelier est obligatoire.';
    if ($name === '')     $errors[] = 'Le nom du contact est obligatoire.';
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Email invalide.';
    if (empty($_SESSION['quote'])) $errors[] = 'Votre liste de devis est vide.';

    if (!$errors) {
        // Vérifie que les références existent toujours et construit le détail
        $items = [];
        foreach ($_SESSION['quote'] as $q) {
            $st = $pdo->prepare('SELECT id, reference, name_fr FROM products WHERE reference = ?');
            $st->execute([$q['ref']]);
            if ($p = $st->fetch()) {
                $items[] = ['ref' => $q['ref'], 'qty' => max(1, (int)$q['qty']), 'name' => $p['name_fr']];
            }
        }
        if (!$items) {
            $errors[] = 'Les produits de votre liste ne sont plus disponibles.';
        } else {
            try {
                $pdo->beginTransaction();
                $st = $pdo->prepare('INSERT INTO quote_requests (request_ref, workshop, contact_name, email, phone, comments, status, created_at) VALUES (?,?,?,?,?,?,\'Nouveau\',NOW())');
                $requestRef = 'TQ-' . strtoupper(bin2hex(random_bytes(4)));
                $st->execute([$requestRef, $workshop, $name, $email, $phone, $comments]);
                $reqId = $pdo->lastInsertId();

                $sti = $pdo->prepare('INSERT INTO quote_request_items (request_id, product_id, reference, product_name, quantity) VALUES (?,?,?,?,?)');
                $stPid = $pdo->prepare('SELECT id FROM products WHERE reference = ?');
                foreach ($items as $it) {
                    $stPid->execute([$it['ref']]);
                    $pid = $stPid->fetchColumn() ?: null;
                    $sti->execute([$reqId, $pid, $it['ref'], $it['name'], $it['qty']]);
                }
                $pdo->commit();

                // Email de notification
                $lines = "Nouvelle demande de devis " . $requestRef . "\n\n";
                $lines .= "Atelier : " . $workshop . "\nContact : " . $name . "\nEmail : " . $email . "\nTéléphone : " . $phone . "\n\n";
                foreach ($items as $it) $lines .= '- ' . $it['ref'] . ' — ' . $it['name'] . ' × ' . $it['qty'] . "\n";
                if ($comments) $lines .= "\nCommentaires : " . $comments . "\n";
                send_mail(NOTIFY_EMAIL, '[' . SITE_NAME . '] Nouvelle demande de devis ' . $requestRef, $lines, $email);

                $_SESSION['quote'] = [];
                $_SESSION['quote_done'] = $requestRef;
                redirect('devis');
            } catch (Exception $ex) {
                if ($pdo->inTransaction()) $pdo->rollBack();
                $errors[] = 'Erreur lors de l\'enregistrement : ' . $ex->getMessage();
            }
        }
    }
}

// Détailler la liste courante
$cart = [];
foreach ($_SESSION['quote'] ?? [] as $q) {
    $st = $pdo->prepare('SELECT p.*, c.name_fr AS cat_name FROM products p LEFT JOIN categories c ON c.id = p.category_id WHERE p.reference = ?');
    $st->execute([$q['ref']]);
    if ($p = $st->fetch()) {
        $p['qty'] = max(1, (int)$q['qty']);
        $cart[] = $p;
    }
}

ob_start();
?>
<div class="pgh"><div class="wrap"><h1><?= __('quote') ?></h1></div></div>

<section class="sec">
  <div class="wrap">
    <?php if ($done_ref): ?>
      <div class="ok-msg">
        <b><?= __('request_sent') ?></b>
        <p><?= __('your_request_ref') ?> : <strong><?= e($done_ref) ?></strong></p>
        <a class="btn" href="<?= url('catalogue') ?>"><?= __('back_catalogue') ?></a>
      </div>
    <?php elseif (!$cart && !$errors): ?>
      <div class="empty">
        <p><?= __('quote_empty') ?></p>
        <a class="btn" href="<?= url('catalogue') ?>"><?= __('cta_catalogue') ?></a>
      </div>
    <?php else: ?>
      <?php foreach ($errors as $er): ?><div class="alert err"><?= e($er) ?></div><?php endforeach; ?>

      <form method="post" action="<?= url('devis') ?>">
        <?= csrf_field() ?>
        <div class="card" style="padding:8px 20px;margin-bottom:28px">
          <?php foreach ($cart as $c): ?>
            <div class="qrow">
              <div>
                <b><?= e($c['reference']) ?></b> <?= e($c['name_fr']) ?>
                <div class="mute" style="font-size:.85rem"><?= e($c['cat_name'] ?? '') ?></div>
              </div>
              <input type="number" name="qty[<?= e($c['reference']) ?>]" min="1" value="<?= (int)$c['qty'] ?>" aria-label="<?= __('quantity') ?>">
              <a class="btn ghost sm" href="<?= url('devis?remove=' . urlencode($c['reference'])) ?>"><?= __('remove') ?></a>
            </div>
          <?php endforeach; ?>
        </div>

        <h2><?= __('workshop_details') ?></h2>
        <div class="frm" style="max-width:760px">
          <label class="fld"><?= __('workshop') ?> *<input type="text" name="workshop" required value="<?= e($_POST['workshop'] ?? '') ?>"></label>
          <label class="fld"><?= __('contact_name') ?> *<input type="text" name="contact_name" required value="<?= e($_POST['contact_name'] ?? '') ?>"></label>
          <label class="fld"><?= __('email') ?> *<input type="email" name="email" required value="<?= e($_POST['email'] ?? '') ?>"></label>
          <label class="fld"><?= __('phone') ?><input type="tel" name="phone" value="<?= e($_POST['phone'] ?? '') ?>"></label>
          <label class="fld full"><?= __('comments') ?><textarea name="comments" rows="4"><?= e($_POST['comments'] ?? '') ?></textarea></label>
        </div>
        <p><button class="btn" type="submit" name="send_quote" value="1"><?= __('send_request') ?></button></p>
      </form>
    <?php endif; ?>
  </div>
</section>
<?php
$content = ob_get_clean();
$page_title = __('quote') . ' – TRANSTORK';
require __DIR__ . '/../includes/layout.php';
