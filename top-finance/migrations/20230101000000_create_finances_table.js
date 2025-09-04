/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('finances', table => {
    table.increments('id').primary();
    table.integer('user_id').notNullable();
    table.decimal('valor', 15, 2).notNullable();
    table.string('descricao').notNullable();
    table.boolean('is_deleted').defaultTo(false).notNullable();
    table.timestamp('created').defaultTo(knex.fn.now()).notNullable();
    table.timestamp('updated').nullable();
    table.timestamp('deleted').nullable();
  });
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function(knex) {
  return knex.schema.dropTable('finances');
};
