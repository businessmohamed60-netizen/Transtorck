<?php
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/db.php';
boot_session();
$LANG = load_lang($_SESSION['lang'] ?? 'fr');

$errors = [];
$sent = false;

if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['send_msg'])) {
    if (!csrf_check($_POST['csrf'] ?? '')) {
        $errors[] = 'Session expirée, veuillez réessayer.';
    }
    $name    = trim($_POST['name'] ?? '');
    $email   = trim($_POST['email'] ?? '');
    $phone   = trim($_POST['phone'] ?? '');
    $subject = trim($_POST['subject'] ?? '');
    $message = trim($_POST['message'] ?? '');

    if ($name === '') $errors[] = 'Votre nom est obligatoire.';
    if (!filter_var($email, FILTER_VALIDATE_EMAIL)) $errors[] = 'Email invalide.';
    if ($message === '') $errors[] = 'Le message est vide.';

    if (!$errors) {
        try {
            $st = $pdo->prepare('INSERT INTO messages (name, email, phone, subject_line, message, created_at) VALUES (?,?,?,?,?,NOW())');
            $st->execute([$name, $email, $phone, $subject, $message]);
            send_mail(NOTIFY_EMAIL, '[' . SITE_NAME . '] Message de contact : ' . ($subject ?: 'sans objet'),
                "Nom : $name\nEmail : $email\nTéléphone : $phone\n\n" . $message, $email);
            $sent = true;
        } catch (Exception $ex) {
            $errors[] = 'Erreur d\'envoi : ' . $ex->getMessage();
        }
    }
}

$settings = [];
foreach ($pdo->query('SELECT skey, svalue FROM settings') as $row) $settings[$row['skey']] = $row['svalue'];

ob_start();
?>
<div class="pgh"><div class="wrap"><h1><?= __('contact') ?></h1><p><?= __('tech_support') ?> &middot; <?= __('sales_quotes') ?></p></div></div>

<section class="sec">
  <div class="wrap">
    <?php if ($sent): ?>
      <div class="ok-msg"><b><?= __('message_sent') ?></b><a class="btn" href="<?= url('contact') ?>" style="margin-top:16px"><?= __('send') ?></a></div>
    <?php else: ?>
      <?php foreach ($errors as $er): ?><div class="alert err"><?= e($er) ?></div><?php endforeach; ?>
      <div class="g2" style="display:grid;grid-template-columns:1fr 1fr;gap:32px;align-items:start">
        <div class="panel">
          <h3><?= __('tech_support') ?></h3>
          <p class="mute"><?= e($settings['contact_email'] ?? NOTIFY_EMAIL) ?></p>
          <p class="mute"><?= e($settings['contact_phone'] ?? '') ?></p>
          <p class="mute"><?= e($settings['contact_address'] ?? '') ?></p>
          <p><a class="btn ghost sm" href="<?= url('devis') ?>"><?= __('sales_quotes') ?></a></p>
        </div>
        <form method="post" action="<?= url('contact') ?>">
          <?= csrf_field() ?>
          <label class="fld"><?= __('contact_name') ?> *<input type="text" name="name" required value="<?= e($_POST['name'] ?? '') ?>"></label>
          <label class="fld"><?= __('email') ?> *<input type="email" name="email" required value="<?= e($_POST['email'] ?? '') ?>"></label>
          <label class="fld"><?= __('phone') ?><input type="tel" name="phone" value="<?= e($_POST['phone'] ?? '') ?>"></label>
          <label class="fld"><?= __('subject') ?><input type="text" name="subject" value="<?= e($_POST['subject'] ?? '') ?>"></label>
          <label class="fld"><?= __('message') ?> *<textarea name="message" rows="5" required><?= e($_POST['message'] ?? '') ?></textarea></label>
          <button class="btn" type="submit" name="send_msg" value="1"><?= __('send') ?></button>
        </form>
      </div>
    <?php endif; ?>
  </div>
</section>
<?php
$content = ob_get_clean();
$page_title = __('contact') . ' – TRANSTORK';
require __DIR__ . '/../includes/layout.php';
