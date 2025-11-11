CREATE TABLE usuarios (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        senha_hash VARCHAR(255) NOT NULL,
        data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
        );

        -- Exemplo de usuários aleatórios com nomes simples
        INSERT INTO usuarios (nome, email, senha_hash) VALUES
        ('Ana', 'ana@email.com', 'Ana'),
        ('Bruno', 'bruno@email.com', 'Bruno'),
        ('Clara', 'clara@email.com', 'Clara'),
        ('Davi', 'davi@email.com', 'Davi'),
        ('Eva', 'eva@email.com', 'Eva');