const mariadb = require('mariadb');

let mariaDBConnectionEstablished = false; // Flag to track connection status

const migrateToMariaDB = async () => {
  if (!mariaDBConnectionEstablished) return; // Skip migration if not connected

  // Retrieve documents to migrate (e.g., with migratedToMariaDB: false flag)
  const Target = require('../models/target'); // Import model within the function
  const documentsToMigrate = await Target.find({ migratedToMariaDB: false });

  for (const doc of documentsToMigrate) {
    // Access data from the document
    const { user_id, starttime, endtime, description, imageData } = doc;

    const pool = mariadb.createPool({host: 'maindb', port: 3306, user: 'user', password: 'password', database: 'photo_prestiges'});
    const connection = await pool.getConnection();

    try {
      // Insert data into MariaDB
      const result = await connection.query("INSERT INTO target value (?, ?, ?, ?, ?, ?)", [
        null,
        user_id,
        starttime,
        endtime,
        description,
        imageData,
      ]);
      console.log("Migrated data to MariaDB:", result);

      // Update migrated flag in MongoDB
      await Target.updateOne({ _id: doc._id }, { $set: { migratedToMariaDB: true } });
    } catch (err) {
      console.error("Error migrating data to MariaDB:", err);
      // Implement error handling (e.g., retry logic)
    } finally {
      connection.end();
    }
  }

  console.log("Finished migrating data from MongoDB");
};

const onMariaDBConnection = () => {
  mariaDBConnectionEstablished = true;
  migrateToMariaDB(); // Trigger data migration
};

module.exports = { onMariaDBConnection };