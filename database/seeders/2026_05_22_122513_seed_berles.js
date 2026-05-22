import db from '../../app/models/modrels.js';

async function up({context: QueryInterface}) {
  if(db.Berles) {
    await db.Berles.bulkCreate([
      
    ]);
  }else {
    await QueryInterface.bulkInsert('berlesek', [

    ]);
  }

}

async function down({context: QueryInterface}) {
  await QueryInterface.bulkDelete('berlesek');
}

export { up, down }
