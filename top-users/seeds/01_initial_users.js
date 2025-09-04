/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.seed = async function(knex) {
  // Deletes ALL existing entries
  await knex('users').del();

  // Insert seed entries
  await knex('users').insert([
    {
      nome: 'Usuário Teste',
      email: 'usuario@teste.com',
      rua: 'Rua Exemplo',
      numero: '123',
      bairro: 'Centro',
      complemento: 'Apto 101',
      cidade: 'São Paulo',
      estado: 'SP',
      cep: '01001-000',
      status: 'ativo',
      is_deleted: false,
      created: new Date(),
    },
    {
      nome: 'Outro Usuário',
      email: 'outro@teste.com',
      rua: 'Avenida Principal',
      numero: '456',
      bairro: 'Jardim',
      cidade: 'Rio de Janeiro',
      estado: 'RJ',
      cep: '20000-000',
      status: 'ativo',
      is_deleted: false,
      created: new Date(),
    },
  ]);
};
