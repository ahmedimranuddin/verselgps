// Creates the first admin and demo office in the configured database.
const bcrypt = require('bcryptjs');
const { load, save, nextId } = require('./db/store');

async function main() {
  const data = await load();

  if (data.admins.length === 0) {
    data.admins.push({
      id: nextId(data, 'admins'),
      username: 'admin',
      email: 'admin@example.com',
      passwordHash: bcrypt.hashSync('Admin@123', 10),
      role: 'superadmin',
      active: true
    });
    console.log('Created admin -> admin / Admin@123');
  } else {
    console.log('Admin already exists, skipping.');
  }

  if (data.offices.length === 0) {
    data.offices.push({
      id: nextId(data, 'offices'),
      name: 'Main Office (Dhaka)',
      latitude: 23.780636,
      longitude: 90.279541,
      radiusMeters: 150,
      startTime: '09:00',
      graceMinutes: 15
    });
    console.log('Created demo office.');
  }

  await save(data);
  console.log('Seed complete.');
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
