<?php
require_once __DIR__ . '/auth.php';
admin_logout();
redirect('admin/login.php');
