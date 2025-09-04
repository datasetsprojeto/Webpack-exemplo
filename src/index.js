// Importando o arquivo CSS principal
import './index.css'; 

// Esperar o carregamento completo do DOM
        document.addEventListener('DOMContentLoaded', function() {
            // Adicionar event listeners aos botões
            document.getElementById('generateBtn').addEventListener('click', criarPiramide);
            document.getElementById('resetBtn').addEventListener('click', resetPiramide);
            
            // Gerar a pirâmide inicial
            criarPiramide();
        });
        
        function criarPiramide() {
            // Obter o número de linhas do input
            const linhas = parseInt(document.getElementById('linhasInput').value) || 5;
            
            // Limitar o número de linhas para evitar problemas de performance/visualização
            const numLinhas = Math.min(Math.max(linhas, 1), 15);
            
            // Selecionar o container da pirâmide
            const container = document.getElementById('piramideContainer');
            container.innerHTML = ''; // Limpar conteúdo anterior
            
            // Criar a pirâmide
            for (let i = 1; i <= numLinhas; i++) {
                // Criar uma string com i números 1
                const linha = '1'.repeat(i);
                
                // Criar elemento de parágrafo para a linha
                const linhaElement = document.createElement('p');
                linhaElement.textContent = linha;
                
                // Adicionar a linha ao container
                container.appendChild(linhaElement);
            }
            
            // Atualizar o valor do input caso tenha sido ajustado
            document.getElementById('linhasInput').value = numLinhas;
        }
        
        function resetPiramide() {
            document.getElementById('linhasInput').value = 5;
            criarPiramide();
        }