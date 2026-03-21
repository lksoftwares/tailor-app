const path = require('path');
const { exec } = require('child_process');
const dbConfig = require('../config/config');
const fs = require('fs');

const env = process.env.NODE_ENV || 'development';
const config = dbConfig[env];

const backupsDir = path.join(__dirname, '../../backups');
if (!fs.existsSync(backupsDir)) fs.mkdirSync(backupsDir, { recursive: true });

const pgDumpPath = `"C:\\Program Files\\PostgreSQL\\18\\bin\\pg_dump.exe"`;

const pgRestorePath = `"C:\\Program Files\\PostgreSQL\\18\\bin\\pg_restore.exe"`;

exports.backupData = (req, res) => {
  try {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupFile = path.join(backupsDir, `backup-${timestamp}.sql`);

    const dbUser = config.username;
    const dbName = config.database;
    const dbHost = config.host;
    const dbPort = config.port || 5432;

    const cmd = `${pgDumpPath} -U ${dbUser} -h ${dbHost} -p ${dbPort} -F c -b -v -f "${backupFile}" ${dbName}`;

    exec(cmd, { env: process.env }, (err, stdout, stderr) => {
      if (err) {
        console.error('Backup error:', stderr);
        return res.status(500).json({ message: 'Backup failed', error: stderr });
      }
      console.log('Backup completed:', stdout);
      return res.json({ message: 'Backup successful', file: backupFile });
    });
  } catch (error) {
    console.error('Backup exception:', error);
    return res.status(500).json({ message: 'Backup failed', error: error.message });
  }
};

exports.restoreData = (req, res) => {
  try {
    const { backupFileName } = req.body;

    if (!backupFileName) {
      return res.status(400).json({ message: 'Please provide backupFileName to restore' });
    }

    const backupFile = path.join(backupsDir, backupFileName);

    if (!fs.existsSync(backupFile)) {
      return res.status(404).json({ message: 'Backup file does not exist' });
    }

    const dbUser = config.username;
    const dbName = config.database;
    const dbHost = config.host;
    const dbPort = config.port || 5432;

    const cmd = `${pgRestorePath} -U ${dbUser} -h ${dbHost} -p ${dbPort} -d ${dbName} -c -v "${backupFile}"`;

    exec(cmd, { env: process.env }, (err, stdout, stderr) => {
      if (err) {
        console.error('Restore error:', stderr);
        return res.status(500).json({ message: 'Restore failed', error: stderr });
      }

      console.log('Restore completed:', stdout);
      return res.json({ message: 'Restore successful', file: backupFile });
    });
  } catch (error) {
    console.error('Restore exception:', error);
    return res.status(500).json({ message: 'Restore failed', error: error.message });
  }
};