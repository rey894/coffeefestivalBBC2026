const Database = require('better-sqlite3');
const path = require('path');

let db;

function getDB() {
  if (!db) {
    db = new Database(path.join(__dirname, 'tickets.db'));
    db.pragma('journal_mode = WAL');
    db.pragma('foreign_keys = ON');
  }
  return db;
}

function initDB() {
  try {
  const db = getDB();

  db.exec(`
    CREATE TABLE IF NOT EXISTS events (
      id               INTEGER PRIMARY KEY AUTOINCREMENT,
      name             TEXT    NOT NULL,
      date             TEXT    NOT NULL,
      time             TEXT    NOT NULL,
      day              INTEGER NOT NULL,
      description      TEXT,
      tagline          TEXT,
      total_slots      INTEGER NOT NULL,
      available_slots  INTEGER NOT NULL,
      price            REAL    NOT NULL,
      category         TEXT
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id                  INTEGER PRIMARY KEY AUTOINCREMENT,
      booking_ref         TEXT    UNIQUE NOT NULL,
      event_id            INTEGER NOT NULL,
      attendee_name       TEXT    NOT NULL,
      email               TEXT    NOT NULL,
      phone               TEXT    NOT NULL,
      slots               INTEGER NOT NULL DEFAULT 1,
      total_amount        REAL    NOT NULL,
      payment_status      TEXT    NOT NULL DEFAULT 'pending',
      xendit_invoice_id   TEXT,
      xendit_payment_url  TEXT,
      created_at          DATETIME DEFAULT CURRENT_TIMESTAMP,
      paid_at             DATETIME,
      FOREIGN KEY (event_id) REFERENCES events(id)
    );

    CREATE TABLE IF NOT EXISTS settings (
      key         TEXT PRIMARY KEY,
      value       TEXT,
      updated_at  DATETIME DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS bundle_components (
      bundle_event_id    INTEGER NOT NULL REFERENCES events(id),
      component_event_id INTEGER NOT NULL REFERENCES events(id),
      PRIMARY KEY (bundle_event_id, component_event_id)
    );
  `);

  // Add missing columns for older databases.
  const bookingColumns = db.prepare('PRAGMA table_info(bookings)').all();
  const hasConfirmationEmailSentAt = bookingColumns.some((c) => c.name === 'confirmation_email_sent_at');
  if (!hasConfirmationEmailSentAt) {
    db.exec('ALTER TABLE bookings ADD COLUMN confirmation_email_sent_at DATETIME');
  }

  const hasRefundNote = bookingColumns.some((c) => c.name === 'refund_note');
  if (!hasRefundNote) {
    db.exec('ALTER TABLE bookings ADD COLUMN refund_note TEXT');
  }

  const upsertSetting = db.prepare(`
    INSERT INTO settings (key, value, updated_at)
    VALUES (?, ?, CURRENT_TIMESTAMP)
    ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = CURRENT_TIMESTAMP
  `);

  // Seed Xendit key from env only if missing in settings
  const xenditSetting = db
    .prepare('SELECT value FROM settings WHERE key = ?')
    .get('xendit_secret_key');
  if (!xenditSetting?.value && process.env.XENDIT_SECRET_KEY) {
    upsertSetting.run('xendit_secret_key', process.env.XENDIT_SECRET_KEY);
  }

  // Seed events only if table is empty
  const { count } = db.prepare('SELECT COUNT(*) as count FROM events').get();
  if (count === 0) {
    const insert = db.prepare(`
      INSERT INTO events (name, date, time, day, description, tagline, total_slots, available_slots, price, category)
      VALUES (@name, @date, @time, @day, @description, @tagline, @total_slots, @available_slots, @price, @category)
    `);

    const seedEvents = db.transaction((events) => {
      for (const e of events) insert.run(e);
    });

    seedEvents([
      {
        name: 'Bukidnon Coffee Festival Brewers Cup: Origins',
        date: 'May 29, 2026',
        time: '1:00 PM',
        day: 1,
        description: "A brewing competition that celebrates the journey of coffee from farm to cup, featuring beans from Philippine farmers and the stories behind every harvest.",
        tagline: "Honor the Origin: Every brew tells a farmer's story",
        total_slots: 30,
        available_slots: 30,
        price: 1500,
        category: 'Competition'
      },
      {
        name: 'Heart of the Heat: Roasting Starters Workshop',
        date: 'May 29, 2026',
        time: '1:00 PM',
        day: 1,
        description: 'An immersive roasting workshop by Otesla Roaster and Global Coffee Systems Inc. Learn the foundations of coffee roasting from industry experts.',
        tagline: 'Where the roast begins',
        total_slots: 10,
        available_slots: 10,
        price: 2000,
        category: 'Workshop'
      },
      {
        name: 'Bukidnon Latte Art Throwdown: Roots & Creations',
        date: 'May 30, 2026',
        time: '8:00 AM',
        day: 2,
        description: 'A high-energy latte art competition where baristas showcase technical precision and create a signature design inspired by the landscapes and culture of Bukidnon.',
        tagline: 'From clean pours to creative roots',
        total_slots: 32,
        available_slots: 32,
        price: 1500,
        category: 'Competition'
      },
      {
        name: 'Creating Your Cup: Advanced Brewing Workshop',
        date: 'May 30, 2026',
        time: '1:00 PM',
        day: 2,
        description: 'An advanced brewing workshop with Lui Selorio of Prism Coffee Roaster, Manila. Elevate your brewing knowledge and refine your technique.',
        tagline: 'Master your craft one cup at a time',
        total_slots: 15,
        available_slots: 15,
        price: 2000,
        category: 'Workshop'
      }
    ]);

    console.log('✅ Events seeded successfully');
  }

  // Seed bundle events if none exist yet
  const { bundleCount } = db.prepare("SELECT COUNT(*) as bundleCount FROM events WHERE category = 'Bundle'").get();
  if (bundleCount === 0) {
    const brewers = db.prepare("SELECT id FROM events WHERE name LIKE 'Bukidnon Coffee Festival Brewers Cup%'").get();
    const latte   = db.prepare("SELECT id FROM events WHERE name LIKE 'Bukidnon Latte Art Throwdown%'").get();
    const roast   = db.prepare("SELECT id FROM events WHERE name LIKE 'Heart of the Heat%'").get();
    const adv     = db.prepare("SELECT id FROM events WHERE name LIKE 'Creating Your Cup%'").get();

    if (brewers && latte && roast && adv) {
      const insertBundle = db.prepare(`
        INSERT INTO events (name, date, time, day, description, tagline, total_slots, available_slots, price, category)
        VALUES (@name, @date, @time, @day, @description, @tagline, @total_slots, @available_slots, @price, @category)
      `);
      const insertComp = db.prepare(
        'INSERT OR IGNORE INTO bundle_components (bundle_event_id, component_event_id) VALUES (?, ?)'
      );

      const seedBundles = db.transaction(() => {
        const { lastInsertRowid: compBundleId } = insertBundle.run({
          name: 'Competition Bundle',
          date: 'May 29–30, 2026', time: 'Multi-Day', day: 1, // placeholder — bundles span multiple days; day field not used for display
          description: 'Experience both the Brewers Cup and the Latte Art Throwdown at a bundled price. Compete in the brew and shine in the art — two events, one unforgettable festival.',
          tagline: 'Brew and pour — the full competition experience',
          total_slots: 10, available_slots: 10, price: 2800, category: 'Bundle'
        });
        insertComp.run(compBundleId, brewers.id);
        insertComp.run(compBundleId, latte.id);

        const { lastInsertRowid: masterBundleId } = insertBundle.run({
          name: "Brewer's Master Track",
          date: 'May 29–30, 2026', time: 'Multi-Day', day: 1, // placeholder — bundles span multiple days; day field not used for display
          description: "Compete in the Brewers Cup Origins then deepen your craft in the Advanced Brewing Workshop. A complete journey from competition floor to workshop table.",
          tagline: "From competition to mastery — the brewer's full path",
          total_slots: 10, available_slots: 10, price: 3250, category: 'Bundle'
        });
        insertComp.run(masterBundleId, brewers.id);
        insertComp.run(masterBundleId, adv.id);

        const { lastInsertRowid: workshopBundleId } = insertBundle.run({
          name: 'Workshop Bundle',
          date: 'May 29–30, 2026', time: 'Multi-Day', day: 1, // placeholder — bundles span multiple days; day field not used for display
          description: 'Learn the fundamentals of roasting then elevate your brewing skills — two hands-on sessions that give you a complete view of coffee craft from bean to cup.',
          tagline: 'Roast it, brew it — two workshops, one coffee journey',
          total_slots: 10, available_slots: 10, price: 3500, category: 'Bundle'
        });
        insertComp.run(workshopBundleId, adv.id);
        insertComp.run(workshopBundleId, roast.id);
      });

      seedBundles();
      console.log('✅ Bundle events seeded successfully');
    } else {
      console.warn('[setup] Could not seed bundles — component events not found');
    }
  }
  } catch (err) {
    console.error('[setup] Failed to initialise database:', err);
    throw err;
  }
}

module.exports = { getDB, initDB };
