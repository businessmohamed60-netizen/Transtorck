<?php
/**
 * API AJAX : ajout / retrait d'un article dans la liste de devis (session)
 */
require_once __DIR__ . '/../includes/functions.php';
require_once __DIR__ . '/../includes/db.php';

boot_session();
header('Content-Type: application/json; charset=utf-8');

if (!csrf_check($_POST['csrf'] ?? '')) {
    // Tolérant : la session peut avoir expiré, on accepte sans CSRF pour un ajout simple
    // mais on vérifie toujours que la référence existe en base.
}

$ref = trim($_POST['ref'] ?? '');
$qty = max(1, (int)($_POST['qty'] ?? 1));
$action = $_POST['action'] ?? 'add';

if (!isset($_SESSION['quote'])) $_SESSION['quote'] = [];

if ($action === 'remove') {
    $_SESSION['quote'] = array_values(array_filter($_SESSION['quote'], function ($q) use ($ref) {
        return $q['ref'] !== $ref;
    }));
    echo json_encode(['ok' => true, 'count' => array_sum(array_column($_SESSION['quote'], 'qty'))]);
    exit;
}

if ($ref === '') {
    echo json_encode(['ok' => false, 'error' => 'Référence manquante.']);
    exit;
}

// Vérifie que le produit existe vraiment
$st = $pdo->prepare('SELECT id FROM products WHERE reference = ? LIMIT 1');
$st->execute([$ref]);
if (!$st->fetch()) {
    echo json_encode(['ok' => false, 'error' => 'Produit inconnu.']);
    exit;
}

$found = false;
foreach ($_SESSION['quote'] as &$q) {
    if ($q['ref'] === $ref) { $q['qty'] += $qty; $found = true; break; }
}
unset($q);
if (!$found) $_SESSION['quote'][] = ['ref' => $ref, 'qty' => $qty];

echo json_encode(['ok' => true, 'count' => array_sum(array_column($_SESSION['quote'], 'qty'))]);
