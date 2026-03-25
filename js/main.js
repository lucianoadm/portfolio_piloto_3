// Configuração de Cores Verde Oliva
const OLIVA_COLORS = {
    primary: '#A8B869',
    secondary: '#8A9A5B',
    tertiary: '#6B7C4A',
    quaternary: '#4A5C3A',
    light: '#C1D3A7',
    veryLight: '#D9E4C8',
    ultraLight: '#F0F5E6',
    white: '#FFFFFF',
    darkText: '#2C3E2A',
    success: '#7A9D7E',
    warning: '#D4A574',
    error: '#D4A574',
    info: '#8FA7B4',
    highlight: '#E8C547'
};

// Sistema de Contador de Visitas Premium
class VisitCounterPremium {
    constructor() {
        this.storageKey = 'portfolio_visits_premium';
        this.init();
    }

    init() {
        this.updateVisitCount();
        this.startRealTimeCounter();
        this.setupPulseEffect();
    }

    updateVisitCount() {
        let visits = parseInt(localStorage.getItem(this.storageKey)) || 0;
        visits++;
        localStorage.setItem(this.storageKey, visits);
        this.animateCounter(visits);
    }

    animateCounter(targetValue) {
        const counter = document.getElementById('visitCount');
        const startValue = 0;
        const duration = 2500;
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            const currentValue = Math.floor(startValue + (targetValue - startValue) * this.easeOutQuart(progress));
            counter.textContent = currentValue.toLocaleString('pt-BR');
            
            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    easeOutQuart(t) {
        return 1 - Math.pow(1 - t, 4);
    }

    startRealTimeCounter() {
        setInterval(() => {
            const visits = parseInt(localStorage.getItem(this.storageKey)) || 0;
            const increment = Math.floor(Math.random() * 5) + 1;
            const newVisits = visits + increment;
            localStorage.setItem(this.storageKey, newVisits);
            this.animateCounter(newVisits);
        }, 20000); // Atualiza a cada 20 segundos
    }

    setupPulseEffect() {
        const pulseElement = document.querySelector('.counter-pulse');
        setInterval(() => {
            pulseElement.style.animation = 'none';
            setTimeout(() => {
                pulseElement.style.animation = 'pulseRing 2s infinite';
            }, 10);
        }, 4000);
    }
}

// Gerenciador de Gráficos Premium
class ChartManagerPremium {
    constructor() {
        this.charts = {};
        this.init();
    }

    init() {
        this.createHeroChart();
        this.createContextChart();
        this.createABCChart();
        this.createKPICharts();
        this.createMainKpiChart();
        this.createAdvancedCharts();
        this.createComparativeCharts();
    }

    createHeroChart() {
        const ctx = document.getElementById('heroChart');
        if (!ctx) return;

        this.charts.hero = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                datasets: [{
                    label: 'Performance',
                    data: [65, 78, 85, 92, 88, 95],
                    borderColor: OLIVA_COLORS.primary,
                    backgroundColor: OLIVA_COLORS.primary + '20',
                    borderWidth: 4,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: OLIVA_COLORS.white,
                    pointBorderColor: OLIVA_COLORS.primary,
                    pointBorderWidth: 3,
                    pointRadius: 8,
                    pointHoverRadius: 12
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: OLIVA_COLORS.tertiary + '20'
                        },
                        ticks: {
                            color: OLIVA_COLORS.tertiary
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: OLIVA_COLORS.tertiary
                        }
                    }
                },
                elements: {
                    point: {
                        hoverBackgroundColor: OLIVA_COLORS.highlight
                    }
                }
            }
        });
    }

    createContextChart() {
        const ctx = document.getElementById('contextChart');
        if (!ctx) return;

        this.charts.context = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Rupturas', 'Divergências', 'Tempo', 'Custo'],
                datasets: [{
                    label: 'Antes',
                    data: [45, 35, 80, 65],
                    backgroundColor: OLIVA_COLORS.warning,
                    borderRadius: 8
                }, {
                    label: 'Depois',
                    data: [8, 2, 15, 25],
                    backgroundColor: OLIVA_COLORS.success,
                    borderRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: OLIVA_COLORS.darkText,
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: OLIVA_COLORS.tertiary + '20'
                        },
                        ticks: {
                            color: OLIVA_COLORS.tertiary
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: OLIVA_COLORS.tertiary
                        }
                    }
                }
            }
        });
    }

    createABCChart() {
        const ctx = document.getElementById('abcChart');
        if (!ctx) return;

        this.charts.abc = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Classe A', 'Classe B', 'Classe C'],
                datasets: [{
                    data: [70, 25, 5],
                    backgroundColor: [
                        OLIVA_COLORS.primary,
                        OLIVA_COLORS.secondary,
                        OLIVA_COLORS.tertiary
                    ],
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '60%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: OLIVA_COLORS.darkText,
                            padding: 20,
                            usePointStyle: true,
                            font: {
                                size: 14,
                                weight: '600'
                            }
                        }
                    }
                }
            }
        });
    }

    createKPICharts() {
        // KPI Chart 1 - Velocidade
        const ctx1 = document.getElementById('kpiChart1');
        if (ctx1) {
            this.charts.kpi1 = new Chart(ctx1, {
                type: 'line',
                data: {
                    labels: ['1', '2', '3', '4', '5', '6'],
                    datasets: [{
                        data: [1.8, 2.0, 2.2, 2.3, 2.4, 2.4],
                        borderColor: OLIVA_COLORS.success,
                        backgroundColor: 'transparent',
                        borderWidth: 3,
                        fill: false,
                        tension: 0.4,
                        pointRadius: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        x: {
                            display: false
                        },
                        y: {
                            display: false
                        }
                    }
                }
            });
        }

        // KPI Chart 2 - Precisão
        const ctx2 = document.getElementById('kpiChart2');
        if (ctx2) {
            this.charts.kpi2 = new Chart(ctx2, {
                type: 'line',
                data: {
                    labels: ['1', '2', '3', '4', '5', '6'],
                    datasets: [{
                        data: [95, 96, 97, 98, 98.7, 98.7],
                        borderColor: OLIVA_COLORS.primary,
                        backgroundColor: 'transparent',
                        borderWidth: 3,
                        fill: false,
                        tension: 0.4,
                        pointRadius: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        x: {
                            display: false
                        },
                        y: {
                            display: false
                        }
                    }
                }
            });
        }

        // KPI Chart 3 - Economia
        const ctx3 = document.getElementById('kpiChart3');
        if (ctx3) {
            this.charts.kpi3 = new Chart(ctx3, {
                type: 'bar',
                data: {
                    labels: ['1', '2', '3', '4', '5', '6'],
                    datasets: [{
                        data: [180, 200, 215, 225, 240, 245],
                        backgroundColor: OLIVA_COLORS.highlight,
                        borderRadius: 4,
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        x: {
                            display: false
                        },
                        y: {
                            display: false
                        }
                    }
                }
            });
        }

        // KPI Chart 4 - Redução de Tempo
        const ctx4 = document.getElementById('kpiChart4');
        if (ctx4) {
            this.charts.kpi4 = new Chart(ctx4, {
                type: 'line',
                data: {
                    labels: ['1', '2', '3', '4', '5', '6'],
                    datasets: [{
                        data: [0, -5, -8, -12, -15, -18],
                        borderColor: OLIVA_COLORS.warning,
                        backgroundColor: 'transparent',
                        borderWidth: 3,
                        fill: false,
                        tension: 0.4,
                        pointRadius: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        x: {
                            display: false
                        },
                        y: {
                            display: false
                        }
                    }
                }
            });
        }
    }

    createMainKpiChart() {
        const ctx = document.getElementById('mainKpiChart');
        if (!ctx) return;

        this.charts.mainKpi = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'],
                datasets: [
                    {
                        label: 'Eficiência',
                        data: [85, 87, 89, 92, 94, 91, 95],
                        borderColor: OLIVA_COLORS.success,
                        backgroundColor: OLIVA_COLORS.success + '20',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Precisão',
                        data: [92, 94, 96, 97, 98, 97, 98.7],
                        borderColor: OLIVA_COLORS.primary,
                        backgroundColor: OLIVA_COLORS.primary + '20',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Produtividade',
                        data: [78, 82, 85, 88, 90, 87, 92],
                        borderColor: OLIVA_COLORS.highlight,
                        backgroundColor: OLIVA_COLORS.highlight + '20',
                        borderWidth: 3,
                        fill: true,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: OLIVA_COLORS.darkText,
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 70,
                        max: 100,
                        grid: {
                            color: OLIVA_COLORS.tertiary + '20'
                        },
                        ticks: {
                            color: OLIVA_COLORS.tertiary
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: OLIVA_COLORS.tertiary
                        }
                    }
                }
            }
        });
    }

    createAdvancedCharts() {
        this.createRadarChart();
        this.createPizzaChart();
        this.createBarrasChart();
    }

    createRadarChart() {
        const ctx = document.getElementById('radarChart');
        if (!ctx) return;

        this.charts.radar = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['Eficiência', 'Precisão', 'Velocidade', 'Custo', 'Qualidade', 'Inovação'],
                datasets: [{
                    label: 'Antes',
                    data: [65, 70, 60, 75, 68, 55],
                    borderColor: OLIVA_COLORS.warning,
                    backgroundColor: OLIVA_COLORS.warning + '30',
                    borderWidth: 3,
                    pointBackgroundColor: OLIVA_COLORS.warning
                }, {
                    label: 'Depois',
                    data: [95, 98, 92, 45, 94, 88],
                    borderColor: OLIVA_COLORS.success,
                    backgroundColor: OLIVA_COLORS.success + '30',
                    borderWidth: 3,
                    pointBackgroundColor: OLIVA_COLORS.success
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: OLIVA_COLORS.darkText,
                            padding: 15,
                            usePointStyle: true
                        }
                    }
                },
                scales: {
                    r: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: OLIVA_COLORS.tertiary + '30'
                        },
                        pointLabels: {
                            color: OLIVA_COLORS.tertiary,
                            font: {
                                size: 12,
                                weight: '600'
                            }
                        },
                        ticks: {
                            display: false
                        }
                    }
                }
            }
        });
    }

    createPizzaChart() {
        const ctx = document.getElementById('pizzaChart');
        if (!ctx) return;

        this.charts.pizza = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['Investimento A', 'Investimento B', 'Investimento C', 'Treinamento', 'Tecnologia'],
                datasets: [{
                    data: [35, 25, 20, 12, 8],
                    backgroundColor: [
                        OLIVA_COLORS.primary,
                        OLIVA_COLORS.secondary,
                        OLIVA_COLORS.tertiary,
                        OLIVA_COLORS.light,
                        OLIVA_COLORS.highlight
                    ],
                    borderWidth: 3,
                    borderColor: OLIVA_COLORS.white,
                    hoverOffset: 15
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: OLIVA_COLORS.darkText,
                            padding: 20,
                            usePointStyle: true,
                            font: {
                                size: 13,
                                weight: '600'
                            }
                        }
                    }
                }
            }
        });
    }

    createBarrasChart() {
        const ctx = document.getElementById('barrasChart');
        if (!ctx) return;

        this.charts.barras = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun'],
                datasets: [{
                    label: 'Antes',
                    data: [65, 68, 70, 67, 69, 65],
                    backgroundColor: OLIVA_COLORS.warning,
                    borderRadius: 8,
                    borderWidth: 0
                }, {
                    label: 'Depois',
                    data: [95, 96, 98, 94, 97, 98],
                    backgroundColor: OLIVA_COLORS.success,
                    borderRadius: 8,
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: OLIVA_COLORS.darkText,
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        grid: {
                            color: OLIVA_COLORS.tertiary + '20'
                        },
                        ticks: {
                            color: OLIVA_COLORS.tertiary
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: OLIVA_COLORS.tertiary
                        }
                    }
                }
            }
        });
    }

    createComparativeCharts() {
        // Adicionar gráficos adicionais de comparação
        this.createVelocimetroChart();
        this.createDispersaoChart();
        this.createLinhasChart();
    }

    createVelocimetroChart() {
        const elemento = document.getElementById('velocimetroChart');
        if (!elemento) return;

        // Usar ECharts para gráficos mais avançados
        const myChart = echarts.init(elemento);
        
        const option = {
            series: [
                {
                    type: 'gauge',
                    startAngle: 180,
                    endAngle: 0,
                    center: ['50%', '75%'],
                    radius: '90%',
                    min: 0,
                    max: 100,
                    splitNumber: 12,
                    itemStyle: {
                        color: OLIVA_COLORS.primary
                    },
                    progress: {
                        show: true,
                        width: 30
                    },
                    pointer: {
                        show: false
                    },
                    axisLine: {
                        lineStyle: {
                            width: 30
                        }
                    },
                    axisTick: {
                        distance: -45,
                        splitNumber: 5,
                        lineStyle: {
                            width: 2,
                            color: '#999'
                        }
                    },
                    splitLine: {
                        distance: -52,
                        length: 14,
                        lineStyle: {
                            width: 3,
                            color: '#999'
                        }
                    },
                    axisLabel: {
                        distance: -20,
                        color: '#999',
                        fontSize: 20
                    },
                    detail: {
                        valueAnimation: true,
                        formatter: '{value}%',
                        color: OLIVA_COLORS.darkText,
                        fontSize: 30,
                        offsetCenter: [0, '70%']
                    },
                    data: [
                        {
                            value: 95,
                            name: 'Performance'
                        }
                    ]
                }
            ]
        };

        myChart.setOption(option);
        this.charts.velocimetro = myChart;
    }

    createDispersaoChart() {
        const ctx = document.getElementById('dispersaoChart');
        if (!ctx) return;

        // Gerar dados aleatórios para dispersão
        const data = [];
        for (let i = 0; i < 50; i++) {
            data.push({
                x: Math.random() * 100,
                y: Math.random() * 100
            });
        }

        this.charts.dispersao = new Chart(ctx, {
            type: 'scatter',
            data: {
                datasets: [{
                    label: 'Relação Custo x Benefício',
                    data: data,
                    backgroundColor: OLIVA_COLORS.primary + '80',
                    borderColor: OLIVA_COLORS.primary,
                    borderWidth: 2,
                    pointRadius: 8,
                    pointHoverRadius: 12
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        type: 'linear',
                        position: 'bottom',
                        title: {
                            display: true,
                            text: 'Investimento (%)',
                            color: OLIVA_COLORS.tertiary
                        },
                        grid: {
                            color: OLIVA_COLORS.tertiary + '20'
                        },
                        ticks: {
                            color: OLIVA_COLORS.tertiary
                        }
                    },
                    y: {
                        title: {
                            display: true,
                            text: 'Retorno (%)',
                            color: OLIVA_COLORS.tertiary
                        },
                        grid: {
                            color: OLIVA_COLORS.tertiary + '20'
                        },
                        ticks: {
                            color: OLIVA_COLORS.tertiary
                        }
                    }
                }
            }
        });
    }

    createLinhasChart() {
        const ctx = document.getElementById('linhasChart');
        if (!ctx) return;

        this.charts.linhas = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'],
                datasets: [
                    {
                        label: 'Eficiência Operacional',
                        data: [65, 68, 72, 78, 82, 85, 88, 90, 92, 94, 95, 98],
                        borderColor: OLIVA_COLORS.success,
                        backgroundColor: 'transparent',
                        borderWidth: 4,
                        fill: false,
                        tension: 0.4,
                        pointBackgroundColor: OLIVA_COLORS.success,
                        pointBorderColor: OLIVA_COLORS.white,
                        pointBorderWidth: 3,
                        pointRadius: 6
                    },
                    {
                        label: 'Meta',
                        data: [80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80, 80],
                        borderColor: OLIVA_COLORS.warning,
                        backgroundColor: 'transparent',
                        borderWidth: 2,
                        borderDash: [10, 5],
                        fill: false,
                        pointRadius: 0
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: OLIVA_COLORS.darkText,
                            padding: 20,
                            usePointStyle: true
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        min: 50,
                        max: 100,
                        grid: {
                            color: OLIVA_COLORS.tertiary + '20'
                        },
                        ticks: {
                            color: OLIVA_COLORS.tertiary
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: OLIVA_COLORS.tertiary
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    }
}

// Sistema de Animações Premium
class AnimationManagerPremium {
    constructor() {
        this.init();
    }

    init() {
        this.setupScrollAnimations();
        this.setupCardAnimations();
        this.setupProgressAnimations();
        this.setupCounters();
    }

    setupScrollAnimations() {
        const observerOptions = {
            threshold: 0.15,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in-premium');
                    
                    // Animações específicas por tipo de elemento
                    if (entry.target.classList.contains('kpi-dashboard-card')) {
                        this.animateKPICard(entry.target);
                    }
                    
 if (entry.target.classList.contains('analise-card-premium')) {
                        this.animateAnaliseCard(entry.target);
                    }
                }
            });
        }, observerOptions);

        // Observar elementos para animação
        document.querySelectorAll('.kpi-dashboard-card, .analise-card-premium, .comparativo-card, .tabela-comparativa-premium').forEach(el => {
            observer.observe(el);
        });
    }

    setupCardAnimations() {
        const cards = document.querySelectorAll('.analise-card-premium');
        
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.15}s`;
            card.classList.add('fade-in-up-premium');
        });
    }

    setupProgressAnimations() {
        const progressBars = document.querySelectorAll('.progress-fill-premium');
        
        progressBars.forEach(bar => {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const progress = bar.getAttribute('data-progress');
                        bar.style.width = progress + '%';
                        observer.unobserve(bar);
                    }
                });
            });
            
            observer.observe(bar);
        });
    }

    setupCounters() {
        const counters = document.querySelectorAll('.kpi-value-large, .metric-value');
        
        counters.forEach(counter => {
            const animateCounter = () => {
                const target = parseInt(counter.textContent) || 0;
                const increment = target / 50;
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if (current < target) {
                        counter.textContent = Math.floor(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target;
                    }
                };
                
                updateCounter();
            };
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        animateCounter();
                        observer.unobserve(counter);
                    }
                });
            });
            
            observer.observe(counter);
        });
    }

    animateKPICard(card) {
        card.style.transform = 'translateY(-10px) scale(1.02)';
        setTimeout(() => {
            card.style.transform = 'translateY(0) scale(1)';
        }, 300);
    }

    animateAnaliseCard(card) {
        card.style.transform = 'translateY(-15px)';
        card.style.boxShadow = 'var(--sombra-premium)';
        setTimeout(() => {
            card.style.transform = 'translateY(0)';
        }, 500);
    }
}

// Sistema de Navegação Premium
class NavigationManagerPremium {
    constructor() {
        this.init();
    }

    init() {
        this.setupSmoothScroll();
        this.setupActiveNavigation();
        this.setupHeaderEffects();
    }

    setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }

    setupActiveNavigation() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link-premium');

        const highlightNavigation = () => {
            const scrollPosition = window.scrollY + 150;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active-premium');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active-premium');
                        }
                    });
                }
            });
        };

        window.addEventListener('scroll', highlightNavigation);
        highlightNavigation(); // Chamar uma vez no carregamento
    }

    setupHeaderEffects() {
        const header = document.querySelector('.header-premium');
        
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled-premium');
            } else {
                header.classList.remove('scrolled-premium');
            }
        });
    }
}

// Funções Auxiliares
function showKPIModal() {
    const modal = document.getElementById('kpiModal');
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeKPIModal() {
    const modal = document.getElementById('kpiModal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function exportTable() {
    const table = document.getElementById('comparativoTable');
    const rows = table.querySelectorAll('tr');
    let csvContent = "\uFEFF"; // BOM para UTF-8
    
    rows.forEach(row => {
        const cells = row.querySelectorAll('th, td');
        const rowData = Array.from(cells).map(cell => {
            let text = cell.innerText.replace(/"/g, '""');
            return `"${text}"`;
        }).join(',');
        csvContent += rowData + "\n";
    });
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'analise_comparativa_luciano_paiva.csv';
    link.click();
}

// Função de Compartilhamento (mantida igual)
function sharePortfolio() {
    if (navigator.share) {
        navigator.share({
            title: 'Luciano Paiva - Dashboard de Otimização de Processos',
            text: 'Conheça o dashboard avançado de KPIs e otimização de processos do Luciano Paiva',
            url: window.location.href
        }).catch(console.error);
    } else {
        const url = window.location.href;
        navigator.clipboard.writeText(url).then(() => {
            alert('Link do dashboard copiado para a área de transferência!');
        }).catch(() => {
            const textArea = document.createElement('textarea');
            textArea.value = url;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            alert('Link do dashboard copiado para a área de transferência!');
        });
    }
}

// Adicionar estilos CSS dinâmicos
const dynamicStylesPremium = `
    .animate-in-premium {
        animation: fadeInUpPremium 0.8s ease-out both;
    }
    
    .fade-in-up-premium {
        opacity: 0;
        transform: translateY(40px);
        animation: fadeInUpPremium 0.8s ease-out both;
    }
    
    .header-premium.scrolled-premium {
        background: rgba(255, 255, 255, 0.98);
        box-shadow: 0 8px 40px rgba(168, 184, 105, 0.15);
    }
    
    .nav-link-premium.active-premium {
        color: var(--verde-oliva-escuro);
        background: rgba(168, 184, 105, 0.15);
    }
    
    .nav-link-premium.active-premium::after {
        width: 80%;
    }
    
    .modal-premium {
        display: none;
        position: fixed;
        z-index: 2000;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        background-color: rgba(0, 0, 0, 0.5);
        backdrop-filter: blur(5px);
    }
    
    .modal-content-premium {
        background-color: var(--branco);
        margin: 10% auto;
        padding: 40px;
        border-radius: var(--border-radius-xxl);
        width: 80%;
        max-width: 600px;
        box-shadow: var(--sombra-premium);
        position: relative;
        animation: modalFadeIn 0.3s ease-out;
    }
    
    .close-modal {
        color: var(--verde-oliva-medio);
        float: right;
        font-size: 32px;
        font-weight: bold;
        cursor: pointer;
        transition: color 0.3s ease;
    }
    
    .close-modal:hover {
        color: var(--verde-oliva-escuro);
    }
    
    @keyframes modalFadeIn {
        from {
            opacity: 0;
            transform: translateY(-50px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;

// Adicionar estilos dinâmicos ao documento
const styleSheetPremium = document.createElement('style');
styleSheetPremium.textContent = dynamicStylesPremium;
document.head.appendChild(styleSheetPremium);

// Inicialização Principal
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todos os sistemas
    new VisitCounterPremium();
    new ChartManagerPremium();
    new AnimationManagerPremium();
    new NavigationManagerPremium();

    // Adicionar efeitos de hover nos cards
    document.querySelectorAll('.kpi-dashboard-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.03)';
            this.style.boxShadow = 'var(--sombra-premium)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'var(--sombra-media)';
        });
    });

    // Adicionar efeito de brilho nos botões flutuantes
    document.querySelectorAll('.floating-btn-premium').forEach(btn => {
        btn.addEventListener('mouseenter', function() {
            this.style.boxShadow = '0 12px 50px rgba(168, 184, 105, 0.4)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.boxShadow = '0 8px 30px rgba(168, 184, 105, 0.15)';
        });
    });

    // Fechar modal ao clicar fora
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('kpiModal');
        if (event.target === modal) {
            closeKPIModal();
        }
    });

    // Adicionar efeitos de digitação nos títulos
    const typewriterElements = document.querySelectorAll('.hero-title-dashboard, .section-title-premium');
    typewriterElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            element.style.transition = 'all 1s ease-out';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, 500);
    });
});