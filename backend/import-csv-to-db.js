/**
 * Script untuk import data dari CSV ke database SQLite
 * Jalankan: node import-csv-to-db.js
 */

const Database = require('better-sqlite3');
const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, '..', 'diogenese.db');
const CSV_PATH = path.join(__dirname, '..', 'data', 'datachina.csv');

console.log('=== Import CSV to Database ===');
console.log(`Database: ${DB_PATH}`);
console.log(`CSV: ${CSV_PATH}`);

// Read CSV
const csvContent = fs.readFileSync(CSV_PATH, 'utf-8');
const lines = csvContent.trim().split('\n');
const headers = lines[0].split(',').map(h => h.trim());

console.log(`\nHeaders: ${headers.join(', ')}`);
console.log(`Total rows: ${lines.length - 1}`);

// Open database
const db = new Database(DB_PATH);

// Check current count
const currentCount = db.prepare('SELECT COUNT(*) as count FROM comics').get();
console.log(`\nCurrent comics in database: ${currentCount.count}`);

if (currentCount.count > 0) {
    console.log('Clearing existing data...');
    db.prepare('DELETE FROM comics').run();
}

// Prepare insert statement
const insert = db.prepare(`
  INSERT INTO comics (title, genre, tipe, release_date, status, rating, peak_view) 
  VALUES (?, ?, ?, ?, ?, ?, ?)
`);

// Insert all rows in a transaction
const insertMany = db.transaction((comics) => {
    for (const comic of comics) {
        insert.run(comic.title, comic.genre, comic.tipe, comic.date, comic.status, comic.rating, comic.peak_view);
    }
});

// Parse CSV and insert
const comicsData = lines.slice(1).map(line => {
    // Handle CSV with potential commas in values (simple split for now)
    const values = line.split(',').map(v => v.trim());
    return {
        title: values[0],
        genre: values[1],
        tipe: values[2],
        date: values[3],
        status: values[4],
        rating: parseFloat(values[5]),
        peak_view: parseInt(values[6])
    };
});

try {
    insertMany(comicsData);
    console.log(`\n✅ Successfully imported ${comicsData.length} comics!`);

    // Verify
    const newCount = db.prepare('SELECT COUNT(*) as count FROM comics').get();
    console.log(`Comics in database now: ${newCount.count}`);

    // Show first 3
    const samples = db.prepare('SELECT title, genre, rating FROM comics LIMIT 3').all();
    console.log('\nSample data:');
    samples.forEach((s, i) => console.log(`  ${i + 1}. ${s.title} - ${s.genre} - Rating: ${s.rating}`));

} catch (error) {
    console.error('❌ Error importing:', error);
}

db.close();
console.log('\nDone!');
