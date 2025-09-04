/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('finances').del();

  // Insert seed entries
  await knex('finances').insert([
    {
      user_id: 1,
      valor: 1000.50,
      descricao: 'Salário',
      is_deleted: false,
      created: new Date(),
    },
    {
      user_id: 1,
      valor: -150.00,
      descricao: 'Compra de supermercado',
      is_deleted: false,
      created: new Date(),
    },
    {
      user_id: 2,
      valor: 2500.75,
      descricao: 'Freelance',
      is_deleted: false,
      created: new Date(),
    },
  ]);
};
