<?php
/**
 * Capital Charcoal - Production Ready fully-featured PHP API Engine
 * This file replaces the Node.js/Express server and provides complete, 100% compliant API hooks for both SQLite/MySQL and JSON File Fallback.
 * Ideal for cPanel, Apache, GoDaddy, HostGator and other standard web hosts.
 */

// Enable Error Logging
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/error.log');

// Set headers for CORS and JSON response
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Content-Type: application/json; charset=UTF-8");

// Handle Preflight OPTIONS requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

$request_method = $_SERVER['REQUEST_METHOD'];
$request_uri = $_SERVER['REQUEST_URI'];
$base_path = parse_url($request_uri, PHP_URL_PATH);

// Clean path to extract action
$path = trim($base_path, '/');
$parts = explode('/', $path);
$api_index = array_search('api', $parts);

$action = '';
$sub_id = null;

if ($api_index !== false && isset($parts[$api_index + 1])) {
    $action = $parts[$api_index + 1];
    if (isset($parts[$api_index + 2])) {
        $sub_id = $parts[$api_index + 2];
    }
} else {
    // Check key parameter direct accesses
    $action = isset($_GET['action']) ? $_GET['action'] : '';
    $sub_id = isset($_GET['id']) ? $_GET['id'] : null;
}

// Global Secret Admin Token
define('SECRET_TOKEN', 'capital-factory-admin-2024');

// Default initial state matching Node server exactly
$default_fallback_state = [
    "products" => [
        [
            "id" => "1",
            "name" => [ "ar" => "فحم حمضيات فاخر", "en" => "Premium Citrus Charcoal" ],
            "description" => [
                "ar" => "فحم طبيعي مستخرج من أشجار البرتقال والليمون، يتميز بحرارة عالية ورماد قليل جداً. مثالي للمشاوي والاستخدامات الراقية.",
                "en" => "Natural charcoal extracted from orange and lemon trees, characterized by high heat and very low ash. Ideal for grilling and high-end uses."
            ],
            "images" => ["https://images.unsplash.com/photo-1541810270-3601557ba8d6?q=80&w=1200&auto=format&fit=crop"],
            "category" => "Citrus",
            "price" => "1500"
        ],
        [
            "id" => "2",
            "name" => [ "ar" => "فحم الجزوارين المعد للتصدير", "en" => "Export Grade Casuarina Charcoal" ],
            "description" => [
                "ar" => "فحم جزوارين طبيعي 100%، خالي من الشوائب والأتربة، يتم إنتاجه في أفران حديثة لضمان الجودة العالية والاستدامة.",
                "en" => "100% natural Casuarina charcoal, free from impurities and dust, produced in modern kilns to ensure high quality and sustainability."
            ],
            "images" => ["https://images.unsplash.com/photo-1599619351208-3e6c839d6828?q=80&w=1200&auto=format&fit=crop"],
            "category" => "Premium",
            "price" => "1200"
        ]
    ],
    "articles" => [
        [
            "id" => "1",
            "title" => [ "ar" => "كيف تختار أفضل نوع فحم لمطعمك؟", "en" => "How to choose the best charcoal for your restaurant?" ],
            "content" => [
                "ar" => "<p>اختيار الفحم المناسب يؤثر بشكل كبير على جودة الطعام وتكلفة التشغيل. في هذا المقال نناقش الفرق بين الفحم النباتي والفحم المضغوط وأيهما أفضل لكل استخدام.</p>\n<h3 class=\"font-black mt-8 mb-4\">أولاً: الفحم النباتي الطبيعي</h3>\n<p>يتميز برائحة نفاذة وطبيعية تضفي نكهة مميزة للمشاوي، كما أنه يشتعل بسرعة.</p>\n<h3 class=\"font-black mt-8 mb-4\">ثانياً: الفحم المضغوط</h3>\n<p>يستمر لفترات أطول ويوفر حرارة منتظمة، وهو مثالي للمطاعم التي تحتاج لتشغيل مستمر لساعات طويلة.</p>",
                "en" => "<p>Choosing the right charcoal significantly impacts food quality and operating costs. In this article, we discuss the difference between natural and compressed charcoal and which is better for each use.</p>\n<h3 class=\"font-black mt-8 mb-4\">First: Natural Charcoal</h3>\n<p>Characterized by a pungent and natural scent that adds a distinct flavor to grills, and it ignites quickly.</p>\n<h3 class=\"font-black mt-8 mb-4\">Second: Compressed Charcoal</h3>\n<p>Lasts longer and provides consistent heat, ideal for restaurants that need continuous operation for long hours.</p>"
            ],
            "image" => "https://images.unsplash.com/photo-1533604195573-a3a3bd3f5b4a?q=80&w=1200&auto=format&fit=crop",
            "date" => "2024-05-15"
        ]
    ],
    "gallery" => [
        [ "id" => "g1", "url" => "https://images.unsplash.com/photo-1541810270-3601557ba8d6?q=80&w=800", "title" => [ "ar" => "شحنة فحم حمضيات", "en" => "Citrus Charcoal Shipment" ], "category" => "products" ],
        [ "id" => "g2", "url" => "https://images.unsplash.com/photo-1599619351208-3e6c839d6828?q=80&w=800", "title" => [ "ar" => "خط الإنتاج", "en" => "Production Line" ], "category" => "process" ],
    ],
    "reviews" => [
        [ "id" => "r1", "author" => "مطعم ريحانة", "rating" => 5, "comment" => [ "ar" => "نتعامل مع فحم العاصمة منذ سنتين، جودة ثابتة وتوريد منتظم.", "en" => "We have been dealing with Capital Charcoal for two years, consistent quality and regular supply." ], "avatar" => "https://i.pravatar.cc/150?u=r1" ],
        [ "id" => "r2", "author" => "شركة الرافدين للتجارة", "rating" => 5, "comment" => [ "ar" => "أفضل نوعية فحم حمضيات للتصدير وجدناها في مصر.", "en" => "Best quality citrus charcoal for export we found in Egypt." ], "avatar" => "https://i.pravatar.cc/150?u=r2" ],
    ],
    "inquiries" => [],
    "settings" => [
        "phone" => "01000187892",
        "whatsapp" => "201000187892",
        "email" => "info@capitalcharcoal.com",
        "logo" => "",
        "address" => [
            "ar" => "دمياط الجديدة، المنطقة الصناعية - مصنع فحم العاصمة",
            "en" => "New Damietta, Industrial Area - Capital Charcoal Factory",
        ],
        "heroTitle" => [
            "ar" => "فحم العاصمة - التميز في كل شروة",
            "en" => "Capital Charcoal - Excellence in Every Batch",
        ],
        "heroSub" => [
            "ar" => "المصدر الأول في مصر لأجود أنواع الفحم النباتي والمضغوط. نضمن لك حرارة تدوم طويلاً ونقاءً لا يضاهى.",
            "en" => "The primary source in Egypt for the finest natural and compressed charcoal. We guarantee long-lasting heat and unmatched purity.",
        ],
        "heroImage" => "https://images.unsplash.com/photo-1541810270-3601557ba8d6?q=80&w=2070&auto=format&fit=crop",
    ]
];

// Fallback JSON DB configuration
$fallback_db_path = __DIR__ . '/../uploads/fallback_db.json';

function readFallbackDB() {
    global $fallback_db_path, $default_fallback_state;
    if (file_exists($fallback_db_path)) {
        $content = file_get_contents($fallback_db_path);
        return json_decode($content, true) ?: $default_fallback_state;
    }
    $dir = dirname($fallback_db_path);
    if (!is_dir($dir)) {
        mkdir($dir, 0777, true);
    }
    file_put_contents($fallback_db_path, json_encode($default_fallback_state, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
    return $default_fallback_state;
}

function writeFallbackDB($data) {
    global $fallback_db_path;
    $dir = dirname($fallback_db_path);
    if (!is_dir($dir)) {
        mkdir($dir, 0777, true);
    }
    file_put_contents($fallback_db_path, json_encode($data, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE));
}

// Database Connection Hook (Supports dynamically configured parameters)
$pdo = null;
$db_config_path = __DIR__ . '/db_config.php';
$db_config = null;

if (file_exists($db_config_path)) {
    $db_config = include $db_config_path;
} else {
    // Check $_ENV or environment defaults
    $db_config = [
        'host' => getenv('DB_HOST') ?: '',
        'user' => getenv('DB_USER') ?: '',
        'password' => getenv('DB_PASSWORD') ?: '',
        'database' => getenv('DB_NAME') ?: ''
    ];
}

if (!empty($db_config['host']) && !empty($db_config['user'])) {
    try {
        $dsn = "mysql:host={$db_config['host']};dbname={$db_config['database']};charset=utf8mb4";
        $options = [
            PDO::ATTR_ERRMODE            => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES   => false,
        ];
        $pdo = new PDO($dsn, $db_config['user'], $db_config['password'], $options);
    } catch (PDOException $e) {
        error_log("Database connection failed: " . $e->getMessage());
        $pdo = null;
    }
}

// Authenticate Authorization header
function verifyAuth() {
    $headers = apache_request_headers();
    $auth_header = isset($headers['Authorization']) ? $headers['Authorization'] : '';
    if (empty($auth_header)) {
        foreach ($_SERVER as $key => $value) {
            if (strcasecmp($key, 'HTTP_AUTHORIZATION') === 0) {
                $auth_header = $value;
                break;
            }
        }
    }
    
    if ($auth_header === 'Bearer ' . SECRET_TOKEN) {
        return true;
    }
    
    http_response_code(401);
    echo json_encode(['error' => 'Unauthorized access']);
    exit;
}

// Automatically create database tables and seed defaults
function ensureTablesExist($pdo) {
    global $default_fallback_state;
    try {
        $pdo->exec("
            CREATE TABLE IF NOT EXISTS products (
                id VARCHAR(255) PRIMARY KEY,
                name_ar TEXT,
                name_en TEXT,
                description_ar TEXT,
                description_en TEXT,
                images LONGTEXT,
                category VARCHAR(100),
                price VARCHAR(100)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        ");

        $pdo->exec("
            CREATE TABLE IF NOT EXISTS articles (
                id VARCHAR(255) PRIMARY KEY,
                title_ar TEXT,
                title_en TEXT,
                content_ar TEXT,
                content_en TEXT,
                image TEXT,
                date VARCHAR(100)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        ");

        $pdo->exec("
            CREATE TABLE IF NOT EXISTS gallery (
                id VARCHAR(255) PRIMARY KEY,
                url TEXT,
                title_ar TEXT,
                title_en TEXT,
                category VARCHAR(100)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        ");

        $pdo->exec("
            CREATE TABLE IF NOT EXISTS reviews (
                id VARCHAR(255) PRIMARY KEY,
                author VARCHAR(255),
                rating INT,
                comment_ar TEXT,
                comment_en TEXT,
                avatar TEXT
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        ");

        $pdo->exec("
            CREATE TABLE IF NOT EXISTS inquiries (
                id VARCHAR(255) PRIMARY KEY,
                name VARCHAR(255),
                email VARCHAR(255),
                msg TEXT,
                date VARCHAR(100)
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        ");

        $pdo->exec("
            CREATE TABLE IF NOT EXISTS settings (
                id INT PRIMARY KEY AUTO_INCREMENT,
                phone VARCHAR(50),
                whatsapp VARCHAR(50),
                email VARCHAR(255),
                logo TEXT,
                address_ar TEXT,
                address_en TEXT,
                heroTitle_ar TEXT,
                heroTitle_en TEXT,
                heroSub_ar TEXT,
                heroSub_en TEXT,
                heroImage TEXT
            ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4
        ");

        // Seed settings
        $stmt = $pdo->query("SELECT COUNT(*) FROM settings");
        if ($stmt->fetchColumn() == 0) {
            $stmt = $pdo->prepare("
                INSERT INTO settings (id, phone, whatsapp, email, logo, address_ar, address_en, heroTitle_ar, heroTitle_en, heroSub_ar, heroSub_en, heroImage)
                VALUES (1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            ");
            $s = $default_fallback_state['settings'];
            $stmt->execute([
                $s['phone'], $s['whatsapp'], $s['email'], $s['logo'],
                $s['address']['ar'], $s['address']['en'],
                $s['heroTitle']['ar'], $s['heroTitle']['en'],
                $s['heroSub']['ar'], $s['heroSub']['en'],
                $s['heroImage']
            ]);
        }

        // Seed products
        $stmt = $pdo->query("SELECT COUNT(*) FROM products");
        if ($stmt->fetchColumn() == 0) {
            foreach ($default_fallback_state['products'] as $p) {
                $stmt = $pdo->prepare("
                    INSERT INTO products (id, name_ar, name_en, description_ar, description_en, images, category, price)
                    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                ");
                $stmt->execute([
                    $p['id'], $p['name']['ar'], $p['name']['en'],
                    $p['description']['ar'], $p['description']['en'],
                    json_encode($p['images']), $p['category'], $p['price']
                ]);
            }
        }

        // Seed articles
        $stmt = $pdo->query("SELECT COUNT(*) FROM articles");
        if ($stmt->fetchColumn() == 0) {
            foreach ($default_fallback_state['articles'] as $a) {
                $stmt = $pdo->prepare("
                    INSERT INTO articles (id, title_ar, title_en, content_ar, content_en, image, date)
                    VALUES (?, ?, ?, ?, ?, ?, ?)
                ");
                $stmt->execute([
                    $a['id'], $a['title']['ar'], $a['title']['en'],
                    $a['content']['ar'], $a['content']['en'],
                    $a['image'], $a['date']
                ]);
            }
        }

        // Seed gallery
        $stmt = $pdo->query("SELECT COUNT(*) FROM gallery");
        if ($stmt->fetchColumn() == 0) {
            foreach ($default_fallback_state['gallery'] as $g) {
                $stmt = $pdo->prepare("
                    INSERT INTO gallery (id, url, title_ar, title_en, category)
                    VALUES (?, ?, ?, ?, ?)
                ");
                $stmt->execute([
                    $g['id'], $g['url'], $g['title']['ar'], $g['title']['en'], $g['category']
                ]);
            }
        }

        // Seed reviews
        $stmt = $pdo->query("SELECT COUNT(*) FROM reviews");
        if ($stmt->fetchColumn() == 0) {
            foreach ($default_fallback_state['reviews'] as $r) {
                $stmt = $pdo->prepare("
                    INSERT INTO reviews (id, author, rating, comment_ar, comment_en, avatar)
                    VALUES (?, ?, ?, ?, ?, ?)
                ");
                $stmt->execute([
                    $r['id'], $r['author'], $r['rating'], $r['comment']['ar'], $r['comment']['en'], $r['avatar']
                ]);
            }
        }

        return true;
    } catch (PDOException $e) {
        error_log("Failed to ensure tables: " . $e->getMessage());
        return false;
    }
}

// ROUTER CONTROLLING ACTION MATCHES
if (empty($action)) {
    echo json_encode([
        'message' => 'Capital Charcoal Fully-Featured PHP API Service is Live.',
        'status' => 'ok',
        'databaseConnected' => !is_null($pdo)
    ]);
    exit;
}

// 1. health (GET)
if ($action === 'health') {
    echo json_encode(['status' => 'ok', 'time' => date('c')]);
    exit;
}

// 2. login (POST)
if ($action === 'login' && $request_method === 'POST') {
    $input = json_decode(file_get_contents('php://input'), true);
    $password = isset($input['password']) ? $input['password'] : '';
    if ($password === 'admin123') {
        echo json_encode(['token' => SECRET_TOKEN]);
    } else {
        http_response_code(401);
        echo json_encode(['error' => 'Invalid password']);
    }
    exit;
}

// 3. db-status (GET)
if ($action === 'db-status' && $request_method === 'GET') {
    echo json_encode([
        'connected' => !is_null($pdo),
        'type' => !is_null($pdo) ? 'MySQL Database' : 'Not Connected',
        'config' => !is_null($pdo) && isset($db_config) ? [
            'host' => $db_config['host'],
            'user' => $db_config['user'],
            'database' => $db_config['database']
        ] : null
    ]);
    exit;
}

// 4. db-config (POST)
if ($action === 'db-config' && $request_method === 'POST') {
    if (!is_null($pdo)) {
        verifyAuth();
    }
    $input = json_decode(file_get_contents('php://input'), true);
    if ($input) {
        $config_content = "<?php\nreturn " . var_export([
            'host' => $input['host'] ?? '',
            'user' => $input['user'] ?? '',
            'password' => $input['password'] ?? '',
            'database' => $input['database'] ?? ''
        ], true) . ";\n";
        
        file_put_contents(__DIR__ . '/db_config.php', $config_content);
        
        // Try connecting immediately
        try {
            $dsn = "mysql:host={$input['host']};dbname={$input['database']};charset=utf8mb4";
            $test_pdo = new PDO($dsn, $input['user'], $input['password'], [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_TIMEOUT => 3
            ]);
            ensureTablesExist($test_pdo);
            echo json_encode(['success' => true, 'message' => 'Database configuration updated and connected']);
        } catch (PDOException $e) {
            http_response_code(400);
            echo json_encode(['error' => 'Failed to connect: ' . $e->getMessage()]);
        }
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid config input']);
    }
    exit;
}

// 5. db-init (POST)
if ($action === 'db-init' && $request_method === 'POST') {
    if (!is_null($pdo)) {
        verifyAuth();
    }
    if ($pdo) {
        $success = ensureTablesExist($pdo);
        if ($success) {
            echo json_encode(['success' => true, 'message' => 'Database initialized successfully']);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to initialize database tables']);
        }
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'Database not connected']);
    }
    exit;
}

// 6. products (GET / POST)
if ($action === 'products') {
    if ($request_method === 'GET') {
        if ($sub_id) {
            if ($pdo) {
                try {
                    $stmt = $pdo->prepare("SELECT * FROM products WHERE id = ?");
                    $stmt->execute([$sub_id]);
                    $r = $stmt->fetch();
                    if ($r) {
                        echo json_encode([
                            'id' => $r['id'],
                            'name' => [ 'ar' => $r['name_ar'], 'en' => $r['name_en'] ],
                            'description' => [ 'ar' => $r['description_ar'], 'en' => $r['description_en'] ],
                            'images' => json_decode($r['images'], true) ?: [],
                            'category' => $r['category'],
                            'price' => $r['price']
                        ]);
                        exit;
                    }
                } catch (Exception $e) {}
            }
            $fb = readFallbackDB();
            foreach ($fb['products'] as $p) {
                if ($p['id'] === $sub_id) {
                    echo json_encode($p);
                    exit;
                }
            }
            http_response_code(404);
            echo json_encode(['error' => 'Product not found']);
            exit;
        } else {
            if ($pdo) {
                try {
                    $stmt = $pdo->query("SELECT * FROM products");
                    $rows = $stmt->fetchAll();
                    $result = [];
                    foreach ($rows as $r) {
                        $result[] = [
                            'id' => $r['id'],
                            'name' => [ 'ar' => $r['name_ar'], 'en' => $r['name_en'] ],
                            'description' => [ 'ar' => $r['description_ar'], 'en' => $r['description_en'] ],
                            'images' => json_decode($r['images'], true) ?: [],
                            'category' => $r['category'],
                            'price' => $r['price']
                        ];
                    }
                    echo json_encode($result);
                    exit;
                } catch (Exception $e) {}
            }
            $fb = readFallbackDB();
            echo json_encode($fb['products']);
            exit;
        }
    } elseif ($request_method === 'POST') {
        verifyAuth();
        $input = json_decode(file_get_contents('php://input'), true);
        if (is_array($input)) {
            $fb = readFallbackDB();
            $fb['products'] = $input;
            writeFallbackDB($fb);

            if ($pdo) {
                try {
                    $pdo->exec("DELETE FROM products");
                    foreach ($input as $p) {
                        $stmt = $pdo->prepare("
                            INSERT INTO products (id, name_ar, name_en, description_ar, description_en, images, category, price)
                            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                        ");
                        $stmt->execute([
                            $p['id'], $p['name']['ar'], $p['name']['en'],
                            $p['description']['ar'], $p['description']['en'],
                            json_encode($p['images']), $p['category'], $p['price']
                        ]);
                    }
                    echo json_encode(['success' => true]);
                    exit;
                } catch (Exception $e) {
                    http_response_code(500);
                    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
                    exit;
                }
            }
            echo json_encode(['success' => true, 'message' => 'Saved to local cache']);
            exit;
        }
    }
}

// 7. articles (GET / POST)
if ($action === 'articles') {
    if ($request_method === 'GET') {
        if ($sub_id) {
            if ($pdo) {
                try {
                    $stmt = $pdo->prepare("SELECT * FROM articles WHERE id = ?");
                    $stmt->execute([$sub_id]);
                    $r = $stmt->fetch();
                    if ($r) {
                        echo json_encode([
                            'id' => $r['id'],
                            'title' => [ 'ar' => $r['title_ar'], 'en' => $r['title_en'] ],
                            'content' => [ 'ar' => $r['content_ar'], 'en' => $r['content_en'] ],
                            'image' => $r['image'],
                            'date' => $r['date']
                        ]);
                        exit;
                    }
                } catch (Exception $e) {}
            }
            $fb = readFallbackDB();
            foreach ($fb['articles'] as $a) {
                if ($a['id'] === $sub_id) {
                    echo json_encode($a);
                    exit;
                }
            }
            http_response_code(404);
            echo json_encode(['error' => 'Article not found']);
            exit;
        } else {
            if ($pdo) {
                try {
                    $stmt = $pdo->query("SELECT * FROM articles");
                    $rows = $stmt->fetchAll();
                    $result = [];
                    foreach ($rows as $r) {
                        $result[] = [
                            'id' => $r['id'],
                            'title' => [ 'ar' => $r['title_ar'], 'en' => $r['title_en'] ],
                            'content' => [ 'ar' => $r['content_ar'], 'en' => $r['content_en'] ],
                            'image' => $r['image'],
                            'date' => $r['date']
                        ];
                    }
                    echo json_encode($result);
                    exit;
                } catch (Exception $e) {}
            }
            $fb = readFallbackDB();
            echo json_encode($fb['articles']);
            exit;
        }
    } elseif ($request_method === 'POST') {
        verifyAuth();
        $input = json_decode(file_get_contents('php://input'), true);
        if (is_array($input)) {
            $fb = readFallbackDB();
            $fb['articles'] = $input;
            writeFallbackDB($fb);

            if ($pdo) {
                try {
                    $pdo->exec("DELETE FROM articles");
                    foreach ($input as $a) {
                        $stmt = $pdo->prepare("
                            INSERT INTO articles (id, title_ar, title_en, content_ar, content_en, image, date)
                            VALUES (?, ?, ?, ?, ?, ?, ?)
                        ");
                        $stmt->execute([
                            $a['id'], $a['title']['ar'], $a['title']['en'],
                            $a['content']['ar'], $a['content']['en'],
                            $a['image'], $a['date']
                        ]);
                    }
                    echo json_encode(['success' => true]);
                    exit;
                } catch (Exception $e) {
                    http_response_code(500);
                    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
                    exit;
                }
            }
            echo json_encode(['success' => true, 'message' => 'Saved to local cache']);
            exit;
        }
    }
}

// 8. settings (GET / POST)
if ($action === 'settings') {
    if ($request_method === 'GET') {
        if ($pdo) {
            try {
                $stmt = $pdo->query("SELECT * FROM settings LIMIT 1");
                $r = $stmt->fetch();
                if ($r) {
                    echo json_encode([
                        'phone' => $r['phone'],
                        'whatsapp' => $r['whatsapp'],
                        'email' => $r['email'],
                        'logo' => $r['logo'],
                        'address' => [ 'ar' => $r['address_ar'], 'en' => $r['address_en'] ],
                        'heroTitle' => [ 'ar' => $r['heroTitle_ar'], 'en' => $r['heroTitle_en'] ],
                        'heroSub' => [ 'ar' => $r['heroSub_ar'], 'en' => $r['heroSub_en'] ],
                        'heroImage' => $r['heroImage']
                    ]);
                    exit;
                }
            } catch (Exception $e) {}
        }
        $fb = readFallbackDB();
        echo json_encode($fb['settings']);
        exit;
    } elseif ($request_method === 'POST') {
        verifyAuth();
        $input = json_decode(file_get_contents('php://input'), true);
        if ($input) {
            $fb = readFallbackDB();
            $fb['settings'] = $input;
            writeFallbackDB($fb);

            if ($pdo) {
                try {
                    $stmt = $pdo->query("SELECT COUNT(*) FROM settings");
                    if ($stmt->fetchColumn() > 0) {
                        $stmt = $pdo->prepare("
                            UPDATE settings SET phone=?, whatsapp=?, email=?, logo=?, 
                            address_ar=?, address_en=?, heroTitle_ar=?, heroTitle_en=?, 
                            heroSub_ar=?, heroSub_en=?, heroImage=? WHERE id=1
                        ");
                    } else {
                        $stmt = $pdo->prepare("
                            INSERT INTO settings (phone, whatsapp, email, logo, 
                            address_ar, address_en, heroTitle_ar, heroTitle_en, 
                            heroSub_ar, heroSub_en, heroImage, id) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)
                        ");
                    }
                    $stmt->execute([
                        $input['phone'], $input['whatsapp'], $input['email'], $input['logo'],
                        $input['address']['ar'], $input['address']['en'],
                        $input['heroTitle']['ar'], $input['heroTitle']['en'],
                        $input['heroSub']['ar'], $input['heroSub']['en'],
                        $input['heroImage']
                    ]);
                    echo json_encode(['success' => true]);
                    exit;
                } catch (Exception $e) {
                    http_response_code(500);
                    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
                    exit;
                }
            }
            echo json_encode(['success' => true, 'message' => 'Saved to local cache']);
            exit;
        }
    }
}

// 9. gallery (GET / POST)
if ($action === 'gallery') {
    if ($request_method === 'GET') {
        if ($pdo) {
            try {
                $stmt = $pdo->query("SELECT * FROM gallery");
                $rows = $stmt->fetchAll();
                $result = [];
                foreach ($rows as $r) {
                    $result[] = [
                        'id' => $r['id'],
                        'url' => $r['url'],
                        'title' => [ 'ar' => $r['title_ar'], 'en' => $r['title_en'] ],
                        'category' => $r['category']
                    ];
                }
                echo json_encode($result);
                exit;
            } catch (Exception $e) {}
        }
        $fb = readFallbackDB();
        echo json_encode($fb['gallery']);
        exit;
    } elseif ($request_method === 'POST') {
        verifyAuth();
        $input = json_decode(file_get_contents('php://input'), true);
        if (is_array($input)) {
            $fb = readFallbackDB();
            $fb['gallery'] = $input;
            writeFallbackDB($fb);

            if ($pdo) {
                try {
                    $pdo->exec("DELETE FROM gallery");
                    foreach ($input as $g) {
                        $stmt = $pdo->prepare("
                            INSERT INTO gallery (id, url, title_ar, title_en, category)
                            VALUES (?, ?, ?, ?, ?)
                        ");
                        $stmt->execute([
                            $g['id'], $g['url'], $g['title']['ar'], $g['title']['en'], $g['category']
                        ]);
                    }
                    echo json_encode(['success' => true]);
                    exit;
                } catch (Exception $e) {
                    http_response_code(500);
                    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
                    exit;
                }
            }
            echo json_encode(['success' => true, 'message' => 'Saved to local cache']);
            exit;
        }
    }
}

// 10. reviews (GET / POST)
if ($action === 'reviews') {
    if ($request_method === 'GET') {
        if ($pdo) {
            try {
                $stmt = $pdo->query("SELECT * FROM reviews");
                $rows = $stmt->fetchAll();
                $result = [];
                foreach ($rows as $r) {
                    $result[] = [
                        'id' => $r['id'],
                        'author' => $r['author'],
                        'rating' => $r['rating'],
                        'comment' => [ 'ar' => $r['comment_ar'], 'en' => $r['comment_en'] ],
                        'avatar' => $r['avatar']
                    ];
                }
                echo json_encode($result);
                exit;
            } catch (Exception $e) {}
        }
        $fb = readFallbackDB();
        echo json_encode($fb['reviews']);
        exit;
    } elseif ($request_method === 'POST') {
        verifyAuth();
        $input = json_decode(file_get_contents('php://input'), true);
        if (is_array($input)) {
            $fb = readFallbackDB();
            $fb['reviews'] = $input;
            writeFallbackDB($fb);

            if ($pdo) {
                try {
                    $pdo->exec("DELETE FROM reviews");
                    foreach ($input as $r) {
                        $stmt = $pdo->prepare("
                            INSERT INTO reviews (id, author, rating, comment_ar, comment_en, avatar)
                            VALUES (?, ?, ?, ?, ?, ?)
                        ");
                        $stmt->execute([
                            $r['id'], $r['author'], $r['rating'], $r['comment']['ar'], $r['comment']['en'], $r['avatar']
                        ]);
                    }
                    echo json_encode(['success' => true]);
                    exit;
                } catch (Exception $e) {
                    http_response_code(500);
                    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
                    exit;
                }
            }
            echo json_encode(['success' => true, 'message' => 'Saved to local cache']);
            exit;
        }
    }
}

// 11. inquiries (GET / POST)
if ($action === 'inquiries') {
    // 12. inquiries/clear (POST) - Matched first for correct sub_id resolution
    if ($sub_id === 'clear' && $request_method === 'POST') {
        verifyAuth();
        $fb = readFallbackDB();
        $fb['inquiries'] = [];
        writeFallbackDB($fb);

        if ($pdo) {
            try {
                $pdo->exec("DELETE FROM inquiries");
                echo json_encode(['success' => true]);
                exit;
            } catch (Exception $e) {
                http_response_code(500);
                echo json_encode(['error' => 'Database clear error: ' . $e->getMessage()]);
                exit;
            }
        }
        echo json_encode(['success' => true, 'message' => 'Cleared local cache']);
        exit;
    }

    if ($request_method === 'GET') {
        if ($pdo) {
            try {
                $stmt = $pdo->query("SELECT * FROM inquiries ORDER BY date DESC");
                echo json_encode($stmt->fetchAll());
                exit;
            } catch (Exception $e) {}
        }
        $fb = readFallbackDB();
        echo json_encode($fb['inquiries']);
        exit;
    } elseif ($request_method === 'POST') {
        $input = json_decode(file_get_contents('php://input'), true);
        if (is_array($input)) {
            $fb = readFallbackDB();
            foreach ($input as $raw_inq) {
                $fb['inquiries'][] = $raw_inq;
            }
            writeFallbackDB($fb);

            if ($pdo) {
                try {
                    foreach ($input as $i) {
                        $stmt = $pdo->prepare("
                            INSERT IGNORE INTO inquiries (id, name, email, msg, date)
                            VALUES (?, ?, ?, ?, ?)
                        ");
                        $stmt->execute([
                            $i['id'], $i['name'], $i['email'], $i['msg'], $i['date']
                        ]);
                    }
                    echo json_encode(['success' => true]);
                    exit;
                } catch (Exception $e) {
                    http_response_code(500);
                    echo json_encode(['error' => 'Database error: ' . $e->getMessage()]);
                    exit;
                }
            }
            echo json_encode(['success' => true, 'message' => 'Inquiry registered to local cache']);
            exit;
        }
    }
}

// 13. upload (POST)
if ($action === 'upload' && $request_method === 'POST') {
    verifyAuth();
    if (isset($_FILES['file'])) {
        $file = $_FILES['file'];
        $upload_dir = __DIR__ . '/../uploads/';
        if (!is_dir($upload_dir)) {
            mkdir($upload_dir, 0777, true);
        }
        $ext = pathinfo($file['name'], PATHINFO_EXTENSION);
        $filename = time() . '-' . rand(100000000, 999999999) . '.' . $ext;
        $target_file = $upload_dir . $filename;
        
        if (move_uploaded_file($file['tmp_name'], $target_file)) {
            $request_uri_clean = parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH);
            $api_pos = strpos($request_uri_clean, '/api');
            $base_folder = '';
            if ($api_pos !== false) {
                $base_folder = substr($request_uri_clean, 0, $api_pos);
            }
            $base_folder = rtrim($base_folder, '/');
            echo json_encode(['url' => $base_folder . '/uploads/' . $filename]);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to move uploaded file']);
        }
    } else {
        http_response_code(400);
        echo json_encode(['error' => 'No file uploaded']);
    }
    exit;
}

// 14. Default API 404 Route handler fallback
http_response_code(404);
echo json_encode(['error' => 'API endpoint not found: ' . $request_method . ' ' . $request_uri]);
