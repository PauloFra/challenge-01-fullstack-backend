/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function(knex) {
  return knex.schema.createTable('users', table => {
    table.increments('id').primary();
    table.string('nome').notNullable();
    table.string('email').notNullable().unique();
    table.string('rua').notNullable();
    table.string('numero').notNullable();
    table.string('bairro').notNullable();
    table.string('complemento');
    table.string('cidade').notNullable();
    table.string('estado').notNullable();
    table.string('cep').notNullable();
    table.enum('status', ['ativo', 'inativo']).defaultTo('ativo').notNullable();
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
  return knex.schema.dropTable('users');
};
