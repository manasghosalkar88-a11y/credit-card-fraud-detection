async function initDashboard() {
    try {
        const response = await fetch('/api/stats');
        const stats = await response.json();

        // Fraud vs Normal Chart
        new Chart(document.getElementById('fraudChart'), {
            type: 'doughnut',
            data: {
                labels: ['Normal', 'Fraud'],
                datasets: [{
                    data: [stats.normal_count, stats.fraud_count],
                    backgroundColor: ['#00b09b', '#ff416c'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: '#94a3b8' }
                    }
                }
            }
        });

        // Amount Distribution Chart
        new Chart(document.getElementById('amountChart'), {
            type: 'bar',
            data: {
                labels: stats.amount_dist.labels,
                datasets: [{
                    label: 'Transaction Count',
                    data: stats.amount_dist.data,
                    backgroundColor: '#4facfe',
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#94a3b8' } },
                    x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
                },
                plugins: {
                    legend: { display: false }
                }
            }
        });

        // Category Chart
        new Chart(document.getElementById('categoryChart'), {
            type: 'line',
            data: {
                labels: stats.fraud_by_category.labels,
                datasets: [{
                    label: 'Fraud Cases',
                    data: stats.fraud_by_category.data,
                    borderColor: '#f093fb',
                    backgroundColor: 'rgba(240, 147, 251, 0.2)',
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { grid: { color: 'rgba(255,255,255,0.1)' }, ticks: { color: '#94a3b8' } },
                    x: { grid: { display: false }, ticks: { color: '#94a3b8' } }
                }
            }
        });

    } catch (error) {
        console.error('Error loading stats:', error);
    }
}

initDashboard();
