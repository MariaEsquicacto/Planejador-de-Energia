<script>
const ctx = document.getElementById('pizzaEnergia');

new Chart(ctx, {
    type: 'pie',
    data: {
        labels: [
            'Hidráulica (55,3%)',
            'Eólica (14,1%)',
            'Solar (9,3%)',
            'Gás Natural (6,3%)',
            'Bagaço de Cana (4,9%)',
            'Licor negro (2,3%)',
            'Nuclear (2,1%)',
            'Importação (1,5%)',
            'Carvão (1,3%)',
            'Outras Renováveis (0,9%)',
            'Óleo diesel (0,6%)'
        ],
        datasets: [{
            data: [55.3, 14.1, 9.3, 6.3, 4.9, 2.3, 2.1, 1.5, 1.3, 0.9, 0.6],
            backgroundColor: [
                '#33A1FF', // Hidráulica
                '#FFB07C', // Eólica
                '#FFE75E', // Solar
                '#8FD6FF', // Gás Natural
                '#68C965', // Bagaço de Cana
                '#C0A16B', // Licor negro
                '#918EF4', // Nuclear
                '#9B9B9B', // Importação
                '#5D4639', // Carvão
                '#7DD87D', // Outras renováveis
                '#C74C4C', // Diesel
            ],
            hoverOffset: 15,   // AUMENTA o setor quando passa o mouse
            borderWidth: 2,
            borderColor: "#fff"
        }]
    },
    options: {
        plugins: {
            legend: {
                position: 'right',
                labels: {
                    font: { size: 14 }
                }
            }
        }
    }
});
</script>
