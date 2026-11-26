<?php
/**
 * TRANSTORK – Configuration générale
 * Modifiez les valeurs ci-dessous selon votre hébergement cPanel.
 * (Ou lancez /install/index.php qui créera ce fichier automatiquement.)
 */

define('DB_HOST', 'localhost');
define('DB_NAME', 'cpaneluser_transtork');
define('DB_USER', 'cpaneluser_ttuser');
define('DB_PASS', 'MotDePasseFort123!');

// URL de base du site, sans slash final. Ex : https://transstork.com ou https://monsite.com/transstork
define('BASE_URL', 'https://example.com');

// Email qui reçoit les notifications (demandes de devis, messages de contact)
define('NOTIFY_EMAIL', 'contact@example.com');

// Fuseau horaire
date_default_timezone_set('Africa/Casablanca');

// Affichage des erreurs : mettre à 0 en production
define('DEBUG', 0);
if (DEBUG) {
    ini_set('display_errors', '1');
    error_reporting(E_ALL);
} else {
    ini_set('display_errors', '0');
    error_reporting(0);
}

define('ROOT_PATH', dirname(__DIR__));
define('UPLOAD_PATH', ROOT_PATH . '/assets/uploads');

if (!defined('SITE_NAME')) define('SITE_NAME', 'TRANSTORK');
