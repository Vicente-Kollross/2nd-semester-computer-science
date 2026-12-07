USE loja;

-- criar dois usuarios: 'gerente'@'localhost' e 'atendente'@'localhost'.
CREATE USER 'gerente'@'localhost'   IDENTIFIED BY '<local-manager-password>';
CREATE USER 'atendente'@'localhost' IDENTIFIED BY '<local-attendant-password>';

-- o gerente deve ter permissao total (all) na tabela produtos, mas apenas select nas tabelas pedidos e itens_pedido.
GRANT ALL PRIVILEGES ON loja.produtos     TO 'gerente'@'localhost';
GRANT SELECT         ON loja.pedidos      TO 'gerente'@'localhost';
GRANT SELECT         ON loja.itens_pedido TO 'gerente'@'localhost';

-- o atendente deve poder apenas dar select na tabela produtos (para ver preco) e insert nas tabelas pedidos e itens_pedido (para criar novos pedidos).
GRANT SELECT ON loja.produtos     TO 'atendente'@'localhost';
GRANT INSERT ON loja.pedidos      TO 'atendente'@'localhost';
GRANT INSERT ON loja.itens_pedido TO 'atendente'@'localhost';

-- o atendente nao pode alterar ou deletar pedidos existentes.
SHOW GRANTS FOR 'atendente'@'localhost';

-- (bonus) o atendente subitamente precisa atualizar o estoque na tabela produtos. qual comando grant voce executaria?
GRANT UPDATE (estoque) ON loja.produtos TO 'atendente'@'localhost';

-- (desafio) crie um trigger que impeca ('signal sqlstate') a exclusao de um pedido se ele tiver sido feito nas ultimas 24 horas.
DELIMITER $$

CREATE TRIGGER trg_bloqueia_delete_pedido_recente
BEFORE DELETE ON pedidos
FOR EACH ROW
BEGIN
    IF OLD.data_pedido > NOW() - INTERVAL 24 HOUR THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Nao e permitido excluir pedidos feitos nas ultimas 24 horas.';
    END IF;
END$$

DELIMITER ;
