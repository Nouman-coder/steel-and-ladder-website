<?php
require __DIR__ . '/config/database.php';
$message='';
if ($_SERVER['REQUEST_METHOD']==='POST') {
  $username=trim($_POST['username'] ?? ''); $password=$_POST['password'] ?? '';
  if ($username==='' || strlen($password)<10) $message='Username required. Password must be at least 10 characters.';
  else {
    $hash=password_hash($password, PASSWORD_DEFAULT);
    $stmt=$pdo->prepare('INSERT INTO admin_users (username,password) VALUES (?,?)');
    try { $stmt->execute([$username,$hash]); $message='Admin account created. IMPORTANT: Now delete setup-admin.php from your project folder.'; }
    catch (PDOException $e) { $message='Could not create account. Username may already exist.'; }
  }
}
?>
<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Create Admin</title><style>body{font:16px Arial;background:#f4f1ed;display:grid;place-items:center;min-height:100vh}.box{background:white;padding:30px;border-radius:14px;width:min(420px,90%);box-shadow:0 8px 30px #0001}input,button{width:100%;padding:12px;margin:8px 0;box-sizing:border-box}button{background:#3e2723;color:white;border:0;cursor:pointer}.msg{color:#8a3b18}</style></head><body><form class="box" method="post"><h2>Steel & Ladder Admin Setup</h2><p>Create your first admin account.</p><label>Username</label><input name="username" required><label>Password (minimum 10 characters)</label><input type="password" name="password" minlength="10" required><button>Create Admin Account</button><p class="msg"><?= htmlspecialchars($message) ?></p></form></body></html>
